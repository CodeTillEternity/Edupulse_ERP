package com.erp.subscription.controller;

import com.edupulse.core.config.RazorpayProperties;
import com.razorpay.Order;
import com.razorpay.OrderClient;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import org.json.JSONObject;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.util.HexFormat;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class RazorpayCheckoutControllerTest {

    private static final String TEST_KEY_ID = "rzp_test_unit_key";
    private static final String TEST_KEY_SECRET = "rzp_test_unit_secret_123456";

    @Test
    void createOrderRejectsAmountUnder100Paise() {
        RazorpayProperties props = configuredProps();
        RazorpayCheckoutController controller = new RazorpayCheckoutController(props);

        ResponseEntity<Map<String, Object>> res = controller.createOrder(Map.of("amount", 99, "currency", "INR"));
        assertThat(res.getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST);
        assertThat(res.getBody()).containsEntry("error", "INVALID_AMOUNT");
    }

    @Test
    void createOrderReturns401WhenCredentialsArePlaceholder() {
        RazorpayProperties props = new RazorpayProperties();
        RazorpayCheckoutController controller = new RazorpayCheckoutController(props);

        ResponseEntity<Map<String, Object>> res = controller.createOrder(Map.of("amount", 500, "currency", "INR"));
        assertThat(res.getStatusCode()).isEqualTo(HttpStatus.UNAUTHORIZED);
        assertThat(res.getBody()).containsEntry("error", "RAZORPAY_AUTH_FAILED");
    }

    @Test
    void createOrderReturnsOrderIdAmountAndCurrencyOnSuccess() throws Exception {
        RazorpayProperties props = configuredProps();
        Order mockOrder = mock(Order.class);
        when(mockOrder.get("id")).thenReturn("order_rzp_unit_001");
        when(mockOrder.get("amount")).thenReturn(500);
        when(mockOrder.get("currency")).thenReturn("INR");

        OrderClient mockOrdersClient = mock(OrderClient.class);
        when(mockOrdersClient.create(any(JSONObject.class))).thenReturn(mockOrder);

        RazorpayClient mockClient = mock(RazorpayClient.class);
        mockClient.orders = mockOrdersClient;

        RazorpayCheckoutController controller = new RazorpayCheckoutController(props) {
            @Override
            protected RazorpayClient createRazorpayClient(String keyId, String keySecret) {
                return mockClient;
            }
        };

        ResponseEntity<Map<String, Object>> res = controller.createOrder(Map.of(
                "amount", 500,
                "currency", "INR",
                "receipt", "rcpt_test_500"
        ));

        assertThat(res.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(res.getBody()).containsEntry("order_id", "order_rzp_unit_001");
        assertThat(res.getBody()).containsEntry("amount", 500L);
        assertThat(res.getBody()).containsEntry("currency", "INR");
    }

    @Test
    void createOrderReturns500OnRazorpayApiFailure() throws Exception {
        RazorpayProperties props = configuredProps();
        OrderClient mockOrdersClient = mock(OrderClient.class);
        when(mockOrdersClient.create(any(JSONObject.class))).thenThrow(new RazorpayException("Gateway timeout"));

        RazorpayClient mockClient = mock(RazorpayClient.class);
        mockClient.orders = mockOrdersClient;

        RazorpayCheckoutController controller = new RazorpayCheckoutController(props) {
            @Override
            protected RazorpayClient createRazorpayClient(String keyId, String keySecret) {
                return mockClient;
            }
        };

        ResponseEntity<Map<String, Object>> res = controller.createOrder(Map.of("amount", 1500));
        assertThat(res.getStatusCode()).isEqualTo(HttpStatus.INTERNAL_SERVER_ERROR);
    }

    @Test
    void verifyPaymentRejectsMissingFields() {
        RazorpayCheckoutController controller = new RazorpayCheckoutController(configuredProps());

        ResponseEntity<Map<String, Object>> res = controller.verifyPayment(Map.of("razorpay_order_id", "order_1"));
        assertThat(res.getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST);
        assertThat(res.getBody()).containsEntry("verified", false);
        assertThat(res.getBody()).containsEntry("error", "MISSING_FIELDS");
    }

    @Test
    void verifyPaymentRejectsSignatureMismatch() {
        RazorpayCheckoutController controller = new RazorpayCheckoutController(configuredProps());

        ResponseEntity<Map<String, Object>> res = controller.verifyPayment(Map.of(
                "razorpay_order_id", "order_123",
                "razorpay_payment_id", "pay_456",
                "razorpay_signature", "tampered_signature"
        ));

        assertThat(res.getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST);
        assertThat(res.getBody()).containsEntry("verified", false);
        assertThat(res.getBody()).containsEntry("error", "SIGNATURE_MISMATCH");
    }

    @Test
    void verifyPaymentAcceptsValidHmacSha256Signature() throws Exception {
        RazorpayCheckoutController controller = new RazorpayCheckoutController(configuredProps());
        String orderId = "order_123";
        String paymentId = "pay_456";
        String validSig = hmacSha256(orderId + "|" + paymentId, TEST_KEY_SECRET);

        ResponseEntity<Map<String, Object>> res = controller.verifyPayment(Map.of(
                "razorpay_order_id", orderId,
                "razorpay_payment_id", paymentId,
                "razorpay_signature", validSig
        ));

        assertThat(res.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(res.getBody()).containsEntry("verified", true);
        assertThat(res.getBody()).containsEntry("status", "paid");
        assertThat(res.getBody()).containsEntry("order_id", orderId);
        assertThat(res.getBody()).containsEntry("payment_id", paymentId);
    }

    private static RazorpayProperties configuredProps() {
        RazorpayProperties props = new RazorpayProperties();
        props.setKeyId(TEST_KEY_ID);
        props.setKeySecret(TEST_KEY_SECRET);
        return props;
    }

    private static String hmacSha256(String data, String secret) throws Exception {
        Mac mac = Mac.getInstance("HmacSHA256");
        mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
        return HexFormat.of().formatHex(mac.doFinal(data.getBytes(StandardCharsets.UTF_8)));
    }
}
