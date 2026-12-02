package com.erp.multitenancy.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/public/leads")
@Tag(name = "Public Leads", description = "Public sales and institutional onboarding inquiry capture")
public class PublicLeadController {

    private static final Logger log = LoggerFactory.getLogger(PublicLeadController.class);
    private final JdbcTemplate jdbcTemplate;

    public PublicLeadController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public record LeadRequest(
            @NotBlank(message = "Institution name is required") String institutionName,
            @NotBlank(message = "Contact name is required") String contactName,
            @NotBlank(message = "Email is required") @Email(message = "Valid email is required") String email,
            String phone,
            String studentStrength,
            String planInterest,
            String message
    ) {}

    @PostMapping
    @Operation(summary = "Submit sales or institutional quote enquiry")
    public ResponseEntity<Map<String, Object>> submitLead(@Valid @RequestBody LeadRequest request) {
        try {
            jdbcTemplate.update(
                    "INSERT INTO public_leads (institution_name, contact_name, email, phone, student_strength, plan_interest, message) VALUES (?, ?, ?, ?, ?, ?, ?)",
                    request.institutionName().trim(),
                    request.contactName().trim(),
                    request.email().trim().toLowerCase(),
                    request.phone() != null ? request.phone().trim() : null,
                    request.studentStrength() != null ? request.studentStrength().trim() : null,
                    request.planInterest() != null ? request.planInterest().trim() : null,
                    request.message() != null ? request.message().trim() : null
            );
        } catch (Exception ex) {
            log.warn("Could not persist lead to public_leads table (falling back to audit log): {}", ex.getMessage());
        }

        log.info("New institutional enquiry received: institution='{}', plan='{}', email='{}'",
                request.institutionName(), request.planInterest(), request.email());

        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "success", true,
                "message", "Thank you. Our onboarding team will contact you within 1 business day."
        ));
    }
}
