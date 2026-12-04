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
import com.erp.finance.student_fee.repository.StudentFeeRepository;
import com.erp.multitenancy.TenantContext;
import com.razorpay.Utils;
import org.json.JSONObject;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.MockedStatic;
import org.mockito.Mockito;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class FeeCollectionServiceTest {

    @Mock
    private StudentFeeRepository studentFeeRepository;

    @Mock
    private PaymentService paymentService;

    private FeeCollectionService feeCollectionService;

    @BeforeEach
    void setUp() {
        TenantContext.clear();
        feeCollectionService = new FeeCollectionService(studentFeeRepository, paymentService);
        ReflectionTestUtils.setField(feeCollectionService, "keyId", "rzp_test_placeholder");
        ReflectionTestUtils.setField(feeCollectionService, "keySecret", "test_secret_12345");
        ReflectionTestUtils.setField(feeCollectionService, "webhookSecret", "webhook_secret_12345");
    }

    @AfterEach
    void tearDown() {
        TenantContext.clear();
    }

    @Test
    void createOrderForInvoice_ReadsRealOutstandingFromStudentFee() {
        StudentFee sf = new StudentFee();
        sf.setId(42L);
        sf.setStudentId(7L);
        sf.setAcademicYearId(1L);
        sf.setTenantId("tenant-alpha");
        sf.setNetPayable(new BigDecimal("50000.00"));
        sf.setOutstandingAmount(new BigDecimal("25000.00"));
        sf.setStatus(StudentFeeStatus.PARTIALLY_PAID);

        when(studentFeeRepository.findById(42L)).thenReturn(Optional.of(sf));

        FeeOrderRequest req = FeeOrderRequest.builder()
                .invoiceNumber("FEE-42")
                .studentName("Riya Verma")
                .studentEmail("riya@school.edu")
                .build();

        FeeOrderResponse res = feeCollectionService.createOrderForInvoice(req);

        assertEquals("FEE-42", res.getInvoiceNumber());
        assertEquals(2500000L, res.getAmountInPaise());
        assertEquals(25000.0, res.getDisplayAmount());
        assertTrue(res.getOrderId().startsWith("order_rzp_"));
    }

    @Test
    void verifyPayment_RecordsPaymentInPostgresLedgerWithIdempotencyKey() {
        StudentFee pendingFee = new StudentFee();
        pendingFee.setId(42L);
        pendingFee.setStudentId(7L);
        pendingFee.setAcademicYearId(1L);
        pendingFee.setTenantId("tenant-alpha");
        pendingFee.setNetPayable(new BigDecimal("25000.00"));
        pendingFee.setOutstandingAmount(new BigDecimal("25000.00"));
        pendingFee.setStatus(StudentFeeStatus.PENDING);

        StudentFee paidFee = new StudentFee();
        paidFee.setId(42L);
        paidFee.setStudentId(7L);
        paidFee.setAcademicYearId(1L);
        paidFee.setTenantId("tenant-alpha");
        paidFee.setNetPayable(new BigDecimal("25000.00"));
        paidFee.setPaidAmount(new BigDecimal("25000.00"));
        paidFee.setOutstandingAmount(BigDecimal.ZERO);
        paidFee.setStatus(StudentFeeStatus.PAID);

        when(studentFeeRepository.findById(42L)).thenReturn(Optional.of(pendingFee), Optional.of(paidFee));

        Receipt mockReceipt = new Receipt();
        mockReceipt.setReceiptNumber("RCPT-2026-001");
        when(paymentService.recordPayment(any(PaymentRequestDto.class), eq(42L))).thenReturn(mockReceipt);

        FeePaymentVerificationRequest verifyReq = FeePaymentVerificationRequest.builder()
                .invoiceNumber("FEE-42")
                .razorpayOrderId("order_123")
                .razorpayPaymentId("pay_live_987")
                .razorpaySignature("valid_sig")
                .build();

        try (MockedStatic<Utils> utilsMock = Mockito.mockStatic(Utils.class)) {
            utilsMock.when(() -> Utils.verifyPaymentSignature(any(JSONObject.class), eq("test_secret_12345")))
                    .thenReturn(true);

            StudentInvoiceLedgerDto result = feeCollectionService.verifyPayment(verifyReq);

            assertEquals("PAID", result.getStatus());
            assertEquals("pay_live_987", result.getPaymentReference());

            ArgumentCaptor<PaymentRequestDto> captor = ArgumentCaptor.forClass(PaymentRequestDto.class);
            verify(paymentService).recordPayment(captor.capture(), eq(42L));
            assertEquals(PaymentMethod.ONLINE, captor.getValue().getPaymentMethod());
            assertEquals(new BigDecimal("25000.00"), captor.getValue().getAmount());
            assertEquals("pay_live_987", captor.getValue().getReferenceNumber());
            assertEquals("rzp_fee_pay_live_987", captor.getValue().getIdempotencyKey());
        }
    }

    @Test
    void verifyPayment_RejectsInvalidSignatureWithoutRecording() {
        FeePaymentVerificationRequest verifyReq = FeePaymentVerificationRequest.builder()
                .invoiceNumber("FEE-42")
                .razorpayOrderId("order_123")
                .razorpayPaymentId("pay_live_987")
                .razorpaySignature("bad_sig")
                .build();

        try (MockedStatic<Utils> utilsMock = Mockito.mockStatic(Utils.class)) {
            utilsMock.when(() -> Utils.verifyPaymentSignature(any(JSONObject.class), eq("test_secret_12345")))
                    .thenReturn(false);

            assertThrows(IllegalArgumentException.class, () -> feeCollectionService.verifyPayment(verifyReq));
            verifyNoInteractions(paymentService);
        }
    }

    @Test
    void handleRazorpayWebhook_RecordsPaymentInTenantLedger() {
        StudentFee pendingFee = new StudentFee();
        pendingFee.setId(99L);
        pendingFee.setStudentId(12L);
        pendingFee.setAcademicYearId(2L);
        pendingFee.setTenantId("tenant-beta");
        pendingFee.setNetPayable(new BigDecimal("15000.00"));
        pendingFee.setOutstandingAmount(new BigDecimal("15000.00"));
        pendingFee.setStatus(StudentFeeStatus.PENDING);

        when(studentFeeRepository.findById(99L)).thenReturn(Optional.of(pendingFee));
        when(paymentService.recordPayment(any(PaymentRequestDto.class), eq(99L))).thenReturn(new Receipt());

        String payload = """
                {
                  "event": "payment.captured",
                  "payload": {
                    "payment": {
                      "entity": {
                        "id": "pay_wh_555",
                        "order_id": "order_wh_111",
                        "amount": 1500000,
                        "notes": {
                          "invoice_number": "FEE-99",
                          "tenant_id": "tenant-beta"
                        }
                      }
                    }
                  }
                }
                """;

        try (MockedStatic<Utils> utilsMock = Mockito.mockStatic(Utils.class)) {
            utilsMock.when(() -> Utils.verifyWebhookSignature(payload, "valid_wh_sig", "webhook_secret_12345"))
                    .thenReturn(true);

            boolean handled = feeCollectionService.handleRazorpayWebhook(payload, "valid_wh_sig");
            assertTrue(handled);
            verify(paymentService).recordPayment(any(PaymentRequestDto.class), eq(99L));
            assertNull(TenantContext.getTenantId(), "TenantContext must be cleared after webhook processing");
        }
    }

    @Test
    void getStudentInvoices_FiltersByActiveTenant() {
        StudentFee f1 = new StudentFee();
        f1.setId(1L);
        f1.setTenantId("tenant-a");
        f1.setAcademicYearId(1L);
        f1.setOutstandingAmount(new BigDecimal("1000.00"));
        f1.setStatus(StudentFeeStatus.PENDING);

        StudentFee f2 = new StudentFee();
        f2.setId(2L);
        f2.setTenantId("tenant-b");
        f2.setAcademicYearId(1L);
        f2.setOutstandingAmount(new BigDecimal("2000.00"));
        f2.setStatus(StudentFeeStatus.PENDING);

        when(studentFeeRepository.findAllWithComponents()).thenReturn(List.of(f1, f2));
        TenantContext.setTenantId("tenant-a");

        List<StudentInvoiceLedgerDto> invoices = feeCollectionService.getStudentInvoices();
        assertEquals(1, invoices.size());
        assertEquals("FEE-1", invoices.get(0).getInvoiceNumber());
    }
}
