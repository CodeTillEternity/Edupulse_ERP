package com.erp.subscription.controller;

import com.edupulse.core.config.RazorpayProperties;
import com.erp.multitenancy.TenantContext;
import com.erp.subscription.service.SaaSBillingService;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.HexFormat;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.UUID;

/**
 * Standard Razorpay Web Checkout API:
 * - POST /api/create-order: creates an order via Razorpay Orders API (minimum 100 paise)
 * - POST /api/verify-payment: verifies HMAC-SHA256(order_id + "|" + payment_id, key_secret)
 */
@RestController
@RequestMapping("/api")
@Tag(name = "Razorpay Standard Checkout", description = "Order creation and HMAC-SHA256 signature verification for Razorpay Standard Web Checkout")
public class RazorpayCheckoutController {

    private static final Logger log = LoggerFactory.getLogger(RazorpayCheckoutController.class);
    private static final long MIN_AMOUNT_PAISE = 100L;

    private final RazorpayProperties razorpayProperties;
    private final SaaSBillingService saaSBillingService;

    public RazorpayCheckoutController(RazorpayProperties razorpayProperties) {
        this(razorpayProperties, null);
    }

    @Autowired
    public RazorpayCheckoutController(RazorpayProperties razorpayProperties,
                                      @Autowired(required = false) SaaSBillingService saaSBillingService) {
        this.razorpayProperties = razorpayProperties;
        this.saaSBillingService = saaSBillingService;
    }

    @PostMapping("/create-order")
    @Operation(summary = "Create Razorpay Order", description = "Creates a Razorpay order in paise (minimum 100 paise) and returns order_id, amount, currency")
    public ResponseEntity<Map<String, Object>> createOrder(@RequestBody(required = false) Map<String, Object> request) {
        Map<String, Object> body = request != null ? request : Map.of();

        Long amount = parseAmount(body.get("amount"));
        if (amount == null || amount < MIN_AMOUNT_PAISE) {
            return ResponseEntity.badRequest().body(Map.of(
                    "error", "INVALID_AMOUNT",
                    "message", "Amount must be at least 100 paise (INR 1.00)."
            ));
        }

        String currency = body.get("currency") != null && !body.get("currency").toString().isBlank()
                ? body.get("currency").toString().trim().toUpperCase()
                : "INR";
        String receipt = body.get("receipt") != null && !body.get("receipt").toString().isBlank()
                ? body.get("receipt").toString().trim()
                : "rcpt_" + UUID.randomUUID().toString().replace("-", "").substring(0, 12);

        String keyId = razorpayProperties != null ? razorpayProperties.getKeyId() : null;
        String keySecret = razorpayProperties != null ? razorpayProperties.getKeySecret() : null;

        if (isPlaceholderOrBlank(keyId) || isPlaceholderOrBlank(keySecret)) {
            log.warn("Razorpay credentials are not configured (placeholder or blank).");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                    "error", "RAZORPAY_AUTH_FAILED",
                    "message", "Razorpay API credentials are not configured."
            ));
        }

        try {
            RazorpayClient client = createRazorpayClient(keyId, keySecret);
            JSONObject orderRequest = new JSONObject();
            orderRequest.put("amount", amount);
            orderRequest.put("currency", currency);
            orderRequest.put("receipt", receipt);

            Order order = client.orders.create(orderRequest);
            String orderId = order.get("id");
            Number orderAmount = order.get("amount");
            String orderCurrency = order.get("currency");

            Map<String, Object> response = new LinkedHashMap<>();
            response.put("order_id", orderId);
            response.put("amount", orderAmount != null ? orderAmount.longValue() : amount);
            response.put("currency", orderCurrency != null ? orderCurrency : currency);
            response.put("key_id", keyId);
            return ResponseEntity.ok(response);
        } catch (RazorpayException ex) {
            String msg = ex.getMessage() != null ? ex.getMessage() : "Razorpay order creation failed";
            if (msg.toLowerCase().contains("authentication") || msg.toLowerCase().contains("401")) {
                log.warn("Razorpay authentication failed during create-order: {}", msg);
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                        "error", "RAZORPAY_AUTH_FAILED",
                        "message", "Razorpay authentication failed."
                ));
            }
            log.error("Razorpay API error during create-order: {}", msg);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "error", "RAZORPAY_ORDER_FAILED",
                    "message", msg
            ));
        } catch (Exception ex) {
            log.error("Unexpected error during Razorpay create-order: {}", ex.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "error", "RAZORPAY_ORDER_FAILED",
                    "message", "Failed to create Razorpay order."
            ));
        }
    }

    @PostMapping("/verify-payment")
    @Operation(summary = "Verify Razorpay Payment Signature", description = "Verifies HMAC-SHA256(order_id + '|' + payment_id, key_secret)")
    public ResponseEntity<Map<String, Object>> verifyPayment(@RequestBody(required = false) Map<String, Object> request) {
        Map<String, Object> body = request != null ? request : Map.of();

        String orderId = asNonBlankString(body.get("razorpay_order_id"));
        String paymentId = asNonBlankString(body.get("razorpay_payment_id"));
        String signature = asNonBlankString(body.get("razorpay_signature"));

        if (orderId == null || paymentId == null || signature == null) {
            return ResponseEntity.badRequest().body(Map.of(
                    "verified", false,
                    "error", "MISSING_FIELDS",
                    "message", "razorpay_order_id, razorpay_payment_id, and razorpay_signature are required."
            ));
        }

        String keySecret = razorpayProperties != null ? razorpayProperties.getKeySecret() : null;
        if (isPlaceholderOrBlank(keySecret)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                    "verified", false,
                    "error", "RAZORPAY_AUTH_FAILED",
                    "message", "Razorpay secret key is not configured."
            ));
        }

        String expectedSignature = computeHmacSha256Hex(orderId + "|" + paymentId, keySecret);
        boolean matches = MessageDigest.isEqual(
                expectedSignature.getBytes(StandardCharsets.UTF_8),
                signature.trim().toLowerCase().getBytes(StandardCharsets.UTF_8)
        );

        if (!matches) {
            log.warn("Razorpay payment signature mismatch for order_id=[{}], payment_id=[{}]", orderId, paymentId);
            return ResponseEntity.badRequest().body(Map.of(
                    "verified", false,
                    "error", "SIGNATURE_MISMATCH",
                    "message", "Payment signature verification failed."
            ));
        }

        String requestedTier = asNonBlankString(body.get("tier"));
        String tenantId = TenantContext.getTenantId();
        if (saaSBillingService != null && tenantId != null && !tenantId.isBlank() && !"default".equalsIgnoreCase(tenantId)) {
            saaSBillingService.activateTenantFromVerifiedOrder(tenantId, requestedTier, orderId, paymentId);
        }

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("verified", true);
        response.put("status", "paid");
        response.put("order_id", orderId);
        response.put("payment_id", paymentId);
        if (requestedTier != null) {
            response.put("tier", requestedTier.toUpperCase());
        }
        return ResponseEntity.ok(response);
    }

    protected RazorpayClient createRazorpayClient(String keyId, String keySecret) throws RazorpayException {
        return new RazorpayClient(keyId, keySecret);
    }

    private static String computeHmacSha256Hex(String data, String secret) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            SecretKeySpec secretKeySpec = new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
            mac.init(secretKeySpec);
            byte[] digest = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        } catch (Exception ex) {
            throw new IllegalStateException("Failed to compute HMAC-SHA256 signature", ex);
        }
    }

    private static Long parseAmount(Object raw) {
        if (raw == null) {
            return null;
        }
        if (raw instanceof Number n) {
            return n.longValue();
        }
        try {
            return Long.parseLong(raw.toString().trim());
        } catch (NumberFormatException ex) {
            return null;
        }
    }

    private static String asNonBlankString(Object raw) {
        if (raw == null) {
            return null;
        }
        String str = raw.toString().trim();
        return str.isEmpty() ? null : str;
    }

    private static boolean isPlaceholderOrBlank(String value) {
        return value == null || value.isBlank() || value.contains("placeholder");
    }
}
