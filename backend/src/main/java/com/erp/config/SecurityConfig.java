package com.erp.config;

import com.erp.security.entrypoint.JwtAuthenticationEntryPoint;
import com.erp.security.handler.CustomAccessDeniedHandler;
import com.erp.security.handler.OAuth2AuthenticationSuccessHandler;
import com.erp.security.jwt.JwtAuthenticationFilter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.header.writers.ReferrerPolicyHeaderWriter;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity(prePostEnabled = true)
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;
    private final JwtAuthenticationEntryPoint jwtAuthenticationEntryPoint;
    private final CustomAccessDeniedHandler customAccessDeniedHandler;
    private final OAuth2AuthenticationSuccessHandler oAuth2SuccessHandler;
    private final ClientRegistrationRepository clientRegistrationRepository;

    @Value("${app.frontend.base-url:http://localhost:5173}")
    private String frontendBaseUrl;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter,
                          JwtAuthenticationEntryPoint jwtAuthenticationEntryPoint,
                          CustomAccessDeniedHandler customAccessDeniedHandler,
                          @Autowired(required = false) OAuth2AuthenticationSuccessHandler oAuth2SuccessHandler,
                          @Autowired(required = false) ClientRegistrationRepository clientRegistrationRepository) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
        this.jwtAuthenticationEntryPoint = jwtAuthenticationEntryPoint;
        this.customAccessDeniedHandler = customAccessDeniedHandler;
        this.oAuth2SuccessHandler = oAuth2SuccessHandler;
        this.clientRegistrationRepository = clientRegistrationRepository;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .cors(org.springframework.security.config.Customizer.withDefaults())
            .csrf(AbstractHttpConfigurer::disable)
            .headers(headers -> {
                headers.frameOptions(frame -> frame.deny());
                headers.contentTypeOptions(org.springframework.security.config.Customizer.withDefaults());
                headers.referrerPolicy(referrer -> referrer
                    .policy(ReferrerPolicyHeaderWriter.ReferrerPolicy.STRICT_ORIGIN_WHEN_CROSS_ORIGIN));
                headers.permissionsPolicy(permissions -> permissions
                    .policy("geolocation=(), microphone=(self), camera=(self)"));
                headers.httpStrictTransportSecurity(hsts -> hsts
                    .includeSubDomains(true)
                    .maxAgeInSeconds(31536000));
                headers.contentSecurityPolicy(csp -> csp
                    .policyDirectives("default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"));
                headers.cacheControl(org.springframework.security.config.Customizer.withDefaults());
            })
            .exceptionHandling(exception -> exception
                .authenticationEntryPoint(jwtAuthenticationEntryPoint)
                .accessDeniedHandler(customAccessDeniedHandler)
            )
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(org.springframework.http.HttpMethod.OPTIONS, "/**").permitAll()
                .requestMatchers("/api/health", "/api/v1/health", "/actuator/health", "/actuator/health/**").permitAll()
                .requestMatchers("/actuator/**").hasRole("SUPER_ADMIN")
                .requestMatchers(org.springframework.http.HttpMethod.POST,
                        "/auth/login", "/auth/refresh", "/auth/forgot-password", "/auth/reset-password",
                        "/api/auth/login", "/api/auth/refresh", "/api/auth/forgot-password", "/api/auth/reset-password").permitAll()
                .requestMatchers("/api/public/**", "/api/v1/public/**", "/oauth2/**", "/login/oauth2/**").permitAll()
                .requestMatchers("/api/v1/saas/webhooks/**").permitAll()
                .requestMatchers(org.springframework.http.HttpMethod.POST, "/api/v1/saas/register", "/api/v1/saas/public/**", "/api/v1/saas/onboard").permitAll()
                .requestMatchers(org.springframework.http.HttpMethod.GET, "/api/v1/saas/public/**").permitAll()
                .requestMatchers(org.springframework.http.HttpMethod.POST, "/api/v1/billing/webhook", "/api/v1/billing/razorpay-webhook", "/api/v1/fees/webhooks/**").permitAll()
                .requestMatchers("/api/v1/saas/admin/**").hasRole("SUPER_ADMIN")
                .requestMatchers("/api/v1/saas/billing/**").authenticated()
                .requestMatchers("/v3/api-docs/**", "/swagger-ui/**", "/swagger-ui.html").permitAll()
                .requestMatchers("/api/password/**").permitAll()
                .requestMatchers(org.springframework.http.HttpMethod.GET, "/api/v1/admissions/public/programs", "/api/v1/admissions/public/academic-years").permitAll()
                .requestMatchers(org.springframework.http.HttpMethod.POST, "/api/v1/admissions/public/register").permitAll()
                .requestMatchers("/api/v1/admissions/public/**").authenticated()
                .requestMatchers("/api/v1/portal/**").hasAnyRole("STUDENT", "SUPER_ADMIN", "ADMIN")
                .anyRequest().authenticated()
            )
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.IF_REQUIRED))
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        if (clientRegistrationRepository != null && oAuth2SuccessHandler != null) {
            String baseUrl = (frontendBaseUrl != null && !frontendBaseUrl.isBlank())
                    ? frontendBaseUrl.replaceAll("/+$", "")
                    : "http://localhost:5173";
            http.oauth2Login(oauth2 -> oauth2
                    .successHandler(oAuth2SuccessHandler)
                    .failureHandler((req, res, ex) -> res.sendRedirect(baseUrl + "/login?oauthError=oauth_failed"))
            );
        }

        return http.build();
    }
    
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }
}