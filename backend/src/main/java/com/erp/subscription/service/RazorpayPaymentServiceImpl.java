package com.erp.subscription.service;

import com.erp.subscription.entity.SubscriptionPlan;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.UUID;

/**
 * Razorpay implementation of PaymentGatewayService for SaaS tenant subscriptions.
 */
@Service
public class RazorpayPaymentServiceImpl implements PaymentGatewayService {

    private static final Logger log = LoggerFactory.getLogger(RazorpayPaymentServiceImpl.class);

    private final SaaSBillingService saaSBillingService;

    public RazorpayPaymentServiceImpl() {
        this.saaSBillingService = null;
    }

    @Autowired
    public RazorpayPaymentServiceImpl(@Autowired(required = false) SaaSBillingService saaSBillingService) {
        this.saaSBillingService = saaSBillingService;
    }

    @Override
    public String createCheckoutSessionUrl(String tenantId,
                                           SubscriptionPlan plan,
                                           String billingCycle,
                                           String successUrl,
                                           String cancelUrl) {
        log.info("Generating Razorpay subscription session for tenant [{}] on plan [{}]", tenantId, plan.getName());
        if (saaSBillingService != null) {
            Map<String, Object> sub = saaSBillingService.createSubscriptionForUpgrade(tenantId, plan.getName());
            Object subId = sub.get("subscriptionId");
            if (subId != null && !subId.toString().isBlank()) {
                return "https://checkout.razorpay.com/v1/checkout.js?subscription_id=" + subId;
            }
        }
        return "https://checkout.razorpay.com/v1/checkout.js?subscription_id=sub_rzp_" + UUID.randomUUID().toString().replace("-", "").substring(0, 14);
    }
}
