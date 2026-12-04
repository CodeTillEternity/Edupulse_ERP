package com.erp.subscription.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/subscription/plans")
public class SaaSPlansController {

    @Value("${razorpay.starter-plan-id:plan_starter_placeholder}")
    private String starterPlanId;

    @Value("${razorpay.pro-plan-id:plan_pro_placeholder}")
    private String proPlanId;

    @Value("${razorpay.enterprise-plan-id:plan_enterprise_placeholder}")
    private String enterprisePlanId;

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getPlans() {
        return ResponseEntity.ok(List.of(
                Map.of(
                        "tier", "STARTER",
                        "name", "Starter Campus",
                        "monthlyPriceInr", 5000,
                        "amountPaise", 500000L,
                        "razorpayPlanId", starterPlanId,
                        "maxStudents", 1000
                ),
                Map.of(
                        "tier", "PROFESSIONAL",
                        "name", "Professional University",
                        "monthlyPriceInr", 15000,
                        "amountPaise", 1500000L,
                        "razorpayPlanId", proPlanId,
                        "maxStudents", 5000
                ),
                Map.of(
                        "tier", "ENTERPRISE",
                        "name", "Enterprise Multi-Campus",
                        "monthlyPriceInr", 25000,
                        "amountPaise", 2500000L,
                        "razorpayPlanId", enterprisePlanId,
                        "maxStudents", 50000
                )
        ));
    }
}
