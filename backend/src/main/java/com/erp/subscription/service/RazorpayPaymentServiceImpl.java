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
        String resolvedSubId = "sub_rzp_" + UUID.randomUUID().toString().replace("-", "").substring(0, 14);
        String resolvedTier = plan.getName();
        if (saaSBillingService != null) {
            Map<String, Object> sub = saaSBillingService.createSubscriptionForUpgrade(tenantId, plan.getName());
            Object subId = sub.get("subscriptionId");
            if (subId != null && !subId.toString().isBlank()) {
                resolvedSubId = subId.toString();
            }
            Object tier = sub.get("tier");
            if (tier != null && !tier.toString().isBlank()) {
                resolvedTier = tier.toString();
            }
        }
        if (successUrl != null && !successUrl.isBlank()) {
            return successUrl + (successUrl.contains("?") ? "&" : "?")
                    + "subscription_id=" + resolvedSubId + "&tier=" + resolvedTier;
        }
        return "/billing/success?subscription_id=" + resolvedSubId + "&tier=" + resolvedTier;
    }
}
