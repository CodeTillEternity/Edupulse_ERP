package com.erp.finance.service;

import com.erp.finance.dto.FeeOrderRequest;
import com.erp.finance.dto.FeeOrderResponse;
import com.erp.finance.dto.FeePaymentVerificationRequest;
import com.erp.finance.dto.PaymentRequestDto;
import com.erp.finance.dto.StudentInvoiceLedgerDto;
import com.erp.finance.enums.PaymentMethod;
import com.erp.finance.enums.StudentFeeStatus;
import com.erp.finance.invoice.entity.Receipt;
import com.erp.finance.student_fee.entity.StudentFee;
import com.erp.finance.student_fee.entity.StudentFeeComponent;
import com.erp.finance.student_fee.repository.StudentFeeRepository;
import com.erp.multitenancy.TenantContext;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import com.razorpay.Utils;
import jakarta.annotation.PostConstruct;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Instant;
import java.time.LocalDate;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class FeeCollectionService {

    private static final Logger log = LoggerFactory.getLogger(FeeCollectionService.class);

    @Value("${razorpay.key-id:rzp_test_placeholder}")
    private String keyId;

    @Value("${razorpay.key-secret:rzp_secret_placeholder}")
    private String keySecret;

    @Value("${razorpay.webhook-secret:rzp_webhook_secret_placeholder}")
    private String webhookSecret;

    private final StudentFeeRepository studentFeeRepository;
    private final PaymentService paymentService;

    private RazorpayClient razorpayClient;

    // Fallback in-memory store used only when JPA repositories are not wired (standalone unit tests)
    private final Map<String, StudentInvoiceLedgerDto> fallbackLedger = new ConcurrentHashMap<>();

    public FeeCollectionService() {
        this.studentFeeRepository = null;
        this.paymentService = null;
    }

    @Autowired
    public FeeCollectionService(
            @Autowired(required = false) StudentFeeRepository studentFeeRepository,
            @Autowired(required = false) PaymentService paymentService) {
        this.studentFeeRepository = studentFeeRepository;
        this.paymentService = paymentService;
    }

    @PostConstruct
    public void init() {
        try {
            if (isLiveCredentialsConfigured()) {
                this.razorpayClient = new RazorpayClient(keyId, keySecret);
            }
        } catch (Exception e) {
            log.warn("Could not initialize RazorpayClient: {}", e.getMessage());
        }
    }

    private boolean isLiveCredentialsConfigured() {
        return keyId != null && !keyId.isBlank() && !keyId.contains("placeholder")
                && keySecret != null && !keySecret.isBlank() && !keySecret.contains("placeholder");
    }

    private Long resolveStudentFeeId(String invoiceNumber) {
        if (invoiceNumber == null || invoiceNumber.isBlank()) {
            return null;
        }
        String normalized = invoiceNumber.trim().toUpperCase(Locale.ROOT);
        if (normalized.startsWith("FEE-")) {
            normalized = normalized.substring(4);
        }
        try {
            return Long.parseLong(normalized);
        } catch (NumberFormatException ex) {
            return null;
        }
    }

    private StudentFee findStudentFeeOrThrow(String invoiceNumber) {
        Long feeId = resolveStudentFeeId(invoiceNumber);
        if (feeId == null || studentFeeRepository == null) {
            throw new IllegalArgumentException("Invoice not found: " + invoiceNumber);
        }
        return studentFeeRepository.findById(feeId)
                .orElseThrow(() -> new IllegalArgumentException("Invoice not found: " + invoiceNumber));
    }

    private StudentInvoiceLedgerDto toLedgerDto(StudentFee sf, String paymentReference, Instant paidAt) {
        BigDecimal displayAmt = (sf.getStatus() == StudentFeeStatus.PAID || sf.getOutstandingAmount() == null)
                ? (sf.getNetPayable() != null ? sf.getNetPayable() : BigDecimal.ZERO)
                : sf.getOutstandingAmount();
        long paise = displayAmt.multiply(BigDecimal.valueOf(100)).setScale(0, RoundingMode.HALF_UP).longValue();

        List<StudentInvoiceLedgerDto.FeeBreakdownItem> breakdown = new ArrayList<>();
        if (sf.getComponents() != null) {
            for (StudentFeeComponent comp : sf.getComponents()) {
                String headName = (comp.getFeeHead() != null && comp.getFeeHead().getName() != null)
                        ? comp.getFeeHead().getName()
                        : "Tuition Component";
                BigDecimal compAmt = comp.getOutstandingAmount() != null ? comp.getOutstandingAmount() : comp.getGrossAmount();
                breakdown.add(new StudentInvoiceLedgerDto.FeeBreakdownItem(
                        headName,
                        compAmt != null ? compAmt.doubleValue() : 0.0
                ));
            }
        }

        return StudentInvoiceLedgerDto.builder()
                .invoiceNumber("FEE-" + sf.getId())
                .title("Institutional Student Fee #" + sf.getId())
                .term("Academic Year #" + sf.getAcademicYearId())
                .totalAmount(displayAmt.doubleValue())
                .amountInPaise(paise)
                .status(sf.getStatus() != null ? sf.getStatus().name() : StudentFeeStatus.PENDING.name())
                .dueDate(sf.getCreatedAt())
                .paidAt(paidAt != null ? paidAt : (sf.getStatus() == StudentFeeStatus.PAID ? sf.getUpdatedAt() : null))
                .paymentReference(paymentReference)
                .breakdown(breakdown)
                .build();
    }

    /**
     * Creates a Razorpay Order for a student tuition invoice backed by the persistent finance ledger.
     */
    public FeeOrderResponse createOrderForInvoice(FeeOrderRequest request) {
        if (request == null || request.getInvoiceNumber() == null || request.getInvoiceNumber().isBlank()) {
            throw new IllegalArgumentException("Invoice number is required");
        }

        String tenantId = TenantContext.getTenantId();
        StudentFee sf = null;
        long amountInPaise;

        if (studentFeeRepository != null) {
            sf = findStudentFeeOrThrow(request.getInvoiceNumber());
            if (sf.getStatus() == StudentFeeStatus.PAID || sf.getOutstandingAmount().compareTo(BigDecimal.ZERO) <= 0) {
                throw new IllegalStateException("Invoice is already settled: " + request.getInvoiceNumber());
            }
            if (tenantId == null || tenantId.isBlank()) {
                tenantId = sf.getTenantId();
            }
            long outstandingPaise = sf.getOutstandingAmount()
                    .multiply(BigDecimal.valueOf(100))
                    .setScale(0, RoundingMode.HALF_UP)
                    .longValue();
            amountInPaise = (request.getAmountInPaise() != null && request.getAmountInPaise() > 0 && request.getAmountInPaise() <= outstandingPaise)
                    ? request.getAmountInPaise()
                    : outstandingPaise;
        } else {
            StudentInvoiceLedgerDto fallbackInv = fallbackLedger.get(request.getInvoiceNumber());
            amountInPaise = (request.getAmountInPaise() != null && request.getAmountInPaise() > 0)
                    ? request.getAmountInPaise()
                    : (fallbackInv != null ? fallbackInv.getAmountInPaise() : 0L);
            if (amountInPaise <= 0) {
                throw new IllegalArgumentException("Invoice not found or zero payable amount: " + request.getInvoiceNumber());
            }
        }

        String orderId = null;
        String receipt = "rcpt_" + request.getInvoiceNumber() + "_" + System.currentTimeMillis();

        if (razorpayClient != null && razorpayClient.orders != null) {
            try {
                JSONObject orderReq = new JSONObject();
                orderReq.put("amount", amountInPaise);
                orderReq.put("currency", "INR");
                orderReq.put("receipt", receipt);

                JSONObject notes = new JSONObject();
                notes.put("invoice_number", request.getInvoiceNumber());
                if (sf != null) {
                    notes.put("student_fee_id", String.valueOf(sf.getId()));
                }
                if (tenantId != null && !tenantId.isBlank()) {
                    notes.put("tenant_id", tenantId);
                }
                notes.put("student_name", request.getStudentName() != null ? request.getStudentName() : "Student");
                notes.put("type", "B2C_STUDENT_FEE");
                orderReq.put("notes", notes);

                Order order = razorpayClient.orders.create(orderReq);
                if (order != null && order.has("id")) {
                    orderId = order.get("id");
                }
            } catch (RazorpayException e) {
                log.error("Razorpay API order creation failed: {}", e.getMessage());
                if (isLiveCredentialsConfigured()) {
                    throw new IllegalStateException("Failed to create Razorpay order: " + e.getMessage(), e);
                }
            }
        }

        if (orderId == null || orderId.isBlank()) {
            if (isLiveCredentialsConfigured()) {
                throw new IllegalStateException("Razorpay order creation returned no order ID");
            }
            orderId = "order_rzp_" + UUID.randomUUID().toString().replace("-", "").substring(0, 14);
        }

        return FeeOrderResponse.builder()
                .orderId(orderId)
                .invoiceNumber(request.getInvoiceNumber())
                .amountInPaise(amountInPaise)
                .displayAmount(amountInPaise / 100.0)
                .currency("INR")
                .keyId(keyId)
                .receipt(receipt)
                .studentName(request.getStudentName() != null ? request.getStudentName() : "Student")
                .studentEmail(request.getStudentEmail() != null ? request.getStudentEmail() : "")
                .description("Tuition Fee Settlement for " + request.getInvoiceNumber())
                .build();
    }

    /**
     * Verifies payment signature and records the payment into the real PostgreSQL finance ledger.
     */
    public StudentInvoiceLedgerDto verifyPayment(FeePaymentVerificationRequest request) {
        if (request == null || request.getInvoiceNumber() == null || request.getInvoiceNumber().isBlank()) {
            throw new IllegalArgumentException("Invoice number is required");
        }

        boolean isValid = false;
        if (keySecret != null && !keySecret.isBlank() && !keySecret.contains("placeholder")
                && request.getRazorpaySignature() != null && !request.getRazorpaySignature().isBlank()) {
            try {
                JSONObject options = new JSONObject();
                options.put("razorpay_order_id", request.getRazorpayOrderId());
                options.put("razorpay_payment_id", request.getRazorpayPaymentId());
                options.put("razorpay_signature", request.getRazorpaySignature());
                isValid = Utils.verifyPaymentSignature(options, keySecret);
            } catch (Exception e) {
                log.error("Razorpay signature verification failed: {}", e.getMessage());
                isValid = false;
            }
        } else {
            log.error("Cannot verify fee payment: Razorpay key-secret or signature missing/placeholder");
        }

        if (!isValid) {
            throw new IllegalArgumentException("Invalid or unverified Razorpay payment signature");
        }

        return recordRazorpayPaymentInLedger(
                request.getInvoiceNumber(),
                request.getRazorpayPaymentId(),
                request.getRazorpayOrderId(),
                null
        );
    }

    /**
     * Handles Razorpay webhook event (payment.captured / order.paid) and records into PostgreSQL ledger.
     */
    public boolean handleRazorpayWebhook(String rawPayload, String signatureHeader) {
        boolean signatureValid = false;
        if (webhookSecret != null && !webhookSecret.isBlank() && !webhookSecret.contains("placeholder")
                && signatureHeader != null && !signatureHeader.isBlank()) {
            try {
                signatureValid = Utils.verifyWebhookSignature(rawPayload, signatureHeader, webhookSecret);
            } catch (Exception e) {
                log.error("Webhook signature check failed: {}", e.getMessage());
                signatureValid = false;
            }
        } else {
            log.error("Razorpay webhook rejected: webhook-secret or signature header missing/placeholder");
        }

        if (!signatureValid) {
            log.error("Invalid Razorpay webhook signature");
            return false;
        }

        try {
            JSONObject root = new JSONObject(rawPayload);
            String event = root.optString("event");

            if ("payment.captured".equals(event) || "order.paid".equals(event)) {
                JSONObject payloadObj = root.optJSONObject("payload");
                if (payloadObj != null) {
                    JSONObject paymentObj = payloadObj.optJSONObject("payment");
                    JSONObject entity = (paymentObj != null) ? paymentObj.optJSONObject("entity") : null;
                    if (entity != null) {
                        String paymentId = entity.optString("id");
                        String orderId = entity.optString("order_id", null);
                        long amountPaise = entity.optLong("amount", 0L);
                        JSONObject notes = entity.optJSONObject("notes");
                        String invoiceNumber = (notes != null) ? notes.optString("invoice_number", null) : null;
                        String studentFeeId = (notes != null) ? notes.optString("student_fee_id", null) : null;
                        String tenantId = (notes != null) ? notes.optString("tenant_id", null) : null;

                        String effectiveInvoice = (invoiceNumber != null && !invoiceNumber.isBlank())
                                ? invoiceNumber
                                : (studentFeeId != null && !studentFeeId.isBlank() ? "FEE-" + studentFeeId : null);

                        if (effectiveInvoice != null && paymentId != null && !paymentId.isBlank()) {
                            String previousTenant = TenantContext.getTenantId();
                            boolean boundTenantHere = false;
                            try {
                                if ((previousTenant == null || previousTenant.isBlank()) && tenantId != null && !tenantId.isBlank()) {
                                    TenantContext.setTenantId(tenantId.trim());
                                    boundTenantHere = true;
                                }
                                recordRazorpayPaymentInLedger(
                                        effectiveInvoice,
                                        paymentId,
                                        orderId,
                                        amountPaise > 0 ? amountPaise : null
                                );
                                log.info("Webhook reconciled into PostgreSQL ledger: Invoice [{}], Payment [{}]", effectiveInvoice, paymentId);
                                return true;
                            } finally {
                                if (boundTenantHere) {
                                    TenantContext.clear();
                                }
                            }
                        }
                    }
                }
            }
        } catch (Exception e) {
            log.error("Failed to process Razorpay webhook payload: {}", e.getMessage());
            return false;
        }

        return true;
    }

    private StudentInvoiceLedgerDto recordRazorpayPaymentInLedger(
            String invoiceNumber,
            String razorpayPaymentId,
            String razorpayOrderId,
            Long amountPaise) {

        if (studentFeeRepository != null && paymentService != null) {
            StudentFee sf = findStudentFeeOrThrow(invoiceNumber);
            BigDecimal amountToRecord;
            if (amountPaise != null && amountPaise > 0) {
                amountToRecord = BigDecimal.valueOf(amountPaise).divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);
            } else {
                amountToRecord = sf.getOutstandingAmount() != null ? sf.getOutstandingAmount() : sf.getNetPayable();
            }

            if (sf.getStatus() != StudentFeeStatus.PAID && amountToRecord != null && amountToRecord.compareTo(BigDecimal.ZERO) > 0) {
                PaymentRequestDto dto = new PaymentRequestDto();
                dto.setStudentId(sf.getStudentId());
                dto.setStudentFeeId(sf.getId());
                dto.setAmount(amountToRecord);
                dto.setPaymentDate(LocalDate.now());
                dto.setPaymentMethod(PaymentMethod.ONLINE);
                dto.setReferenceNumber(razorpayPaymentId != null && !razorpayPaymentId.isBlank()
                        ? razorpayPaymentId
                        : ("RZP-" + System.currentTimeMillis()));
                dto.setIdempotencyKey(razorpayPaymentId != null && !razorpayPaymentId.isBlank()
                        ? "rzp_fee_" + razorpayPaymentId
                        : null);
                dto.setRemarks(razorpayOrderId != null && !razorpayOrderId.isBlank()
                        ? "Razorpay Online Settlement (Order: " + razorpayOrderId + ")"
                        : "Razorpay Online Settlement");

                Receipt receipt = paymentService.recordPayment(dto, sf.getId());
                log.info("Recorded Razorpay payment [{}] into finance ledger for StudentFee [{}], Receipt [{}]",
                        dto.getReferenceNumber(), sf.getId(), receipt != null ? receipt.getReceiptNumber() : "N/A");
            }

            StudentFee refreshed = findStudentFeeOrThrow(invoiceNumber);
            return toLedgerDto(refreshed, razorpayPaymentId, Instant.now());
        }

        StudentInvoiceLedgerDto invoice = fallbackLedger.get(invoiceNumber);
        if (invoice == null) {
            throw new IllegalArgumentException("Invoice not found: " + invoiceNumber);
        }
        invoice.setStatus("PAID");
        invoice.setPaidAt(Instant.now());
        invoice.setPaymentReference(razorpayPaymentId);
        fallbackLedger.put(invoiceNumber, invoice);
        return invoice;
    }

    /**
     * Returns student fee ledger invoices from PostgreSQL.
     */
    public List<StudentInvoiceLedgerDto> getStudentInvoices() {
        if (studentFeeRepository != null) {
            String activeTenant = TenantContext.getTenantId();
            List<StudentFee> fees = studentFeeRepository.findAllWithComponents();
            List<StudentInvoiceLedgerDto> result = new ArrayList<>();
            for (StudentFee sf : fees) {
                if (activeTenant == null || activeTenant.isBlank() || activeTenant.equalsIgnoreCase(sf.getTenantId())) {
                    result.add(toLedgerDto(sf, null, null));
                }
            }
            return result;
        }
        return new ArrayList<>(fallbackLedger.values());
    }
}
