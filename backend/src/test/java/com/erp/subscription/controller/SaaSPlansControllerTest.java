package com.erp.subscription.controller;

import org.junit.jupiter.api.Test;
import org.springframework.http.ResponseEntity;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;

class SaaSPlansControllerTest {

    @Test
    void getPlans_returnsStarterProfessionalAndEnterpriseTiers() {
        SaaSPlansController controller = new SaaSPlansController();
        ReflectionTestUtils.setField(controller, "starterPlanId", "plan_starter_1");
        ReflectionTestUtils.setField(controller, "proPlanId", "plan_pro_1");
        ReflectionTestUtils.setField(controller, "enterprisePlanId", "plan_ent_1");

        ResponseEntity<List<Map<String, Object>>> response = controller.getPlans();
        assertThat(response.getStatusCode().value()).isEqualTo(200);
        assertThat(response.getBody()).hasSize(3);
        assertThat(response.getBody().get(0).get("monthlyPriceInr")).isEqualTo(5000);
        assertThat(response.getBody().get(1).get("monthlyPriceInr")).isEqualTo(15000);
        assertThat(response.getBody().get(2).get("monthlyPriceInr")).isEqualTo(25000);
    }
}
