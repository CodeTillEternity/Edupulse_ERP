package com.erp.security.handler;

import com.erp.auth.entity.AppUser;
import com.erp.auth.repository.UserRepository;
import com.erp.auth.service.SessionService;
import com.erp.multitenancy.entity.TenantRegistry;
import com.erp.multitenancy.repository.TenantRegistryRepository;
import com.erp.security.jwt.JwtProperties;
import com.erp.security.jwt.JwtService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.springframework.web.util.UriComponentsBuilder;

import java.io.IOException;
import java.util.Optional;

/**
 * Issues EduPulse JWT access/refresh tokens after a successful Google OAuth2 sign-in
 * for provisioned institutional accounts and redirects back to the frontend login callback.
 */
@Component
public class OAuth2AuthenticationSuccessHandler implements AuthenticationSuccessHandler {

    private static final Logger log = LoggerFactory.getLogger(OAuth2AuthenticationSuccessHandler.class);

    private final UserRepository userRepository;
    private final JwtService jwtService;
    private final SessionService sessionService;
    private final JwtProperties jwtProperties;
    private final TenantRegistryRepository tenantRegistryRepository;

    @Value("${app.frontend.base-url:http://localhost:5173}")
    private String frontendBaseUrl;

    @Value("${app.cookie.secure:false}")
    private boolean cookieSecure;

    @Value("${app.cookie.same-site:Lax}")
    private String cookieSameSite;

    public OAuth2AuthenticationSuccessHandler(
            UserRepository userRepository,
            JwtService jwtService,
            SessionService sessionService,
            JwtProperties jwtProperties,
            TenantRegistryRepository tenantRegistryRepository) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
        this.sessionService = sessionService;
        this.jwtProperties = jwtProperties;
        this.tenantRegistryRepository = tenantRegistryRepository;
    }

    @Override
    public void onAuthenticationSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication) throws IOException {
        String baseUrl = (frontendBaseUrl != null && !frontendBaseUrl.isBlank())
                ? frontendBaseUrl.replaceAll("/+$", "")
                : "http://localhost:5173";

        if (!(authentication.getPrincipal() instanceof OAuth2User oauthUser)) {
            response.sendRedirect(baseUrl + "/login?oauthError=invalid_principal");
            return;
        }

        String email = oauthUser.getAttribute("email");
        if (email == null || email.isBlank()) {
            response.sendRedirect(baseUrl + "/login?oauthError=missing_email");
            return;
        }

        Optional<AppUser> userOpt = userRepository.findGlobalByUsernameOrEmailIgnoreCase(email.trim())
                .or(() -> userRepository.findByEmailIgnoreCase(email.trim()));
        if (userOpt.isEmpty()) {
            String fullName = oauthUser.getAttribute("name");
            String registerUrl = UriComponentsBuilder.fromUriString(baseUrl + "/register")
                    .queryParam("oauthEmail", email.trim())
                    .queryParam("oauthName", fullName != null ? fullName.trim() : "")
                    .build()
                    .encode()
                    .toUriString();
            log.info("OAuth2 user '{}' has no institutional account yet; redirecting to registration", email);
            response.sendRedirect(registerUrl);
            return;
        }
        if (!userOpt.get().isEnabled()) {
            log.warn("OAuth2 login rejected for disabled email: {}", email);
            response.sendRedirect(baseUrl + "/login?oauthError=account_not_found");
            return;
        }

        AppUser user = userOpt.get();
        String accessToken = jwtService.generateAccessToken(user);
        UserDetails principal = User.withUsername(user.getUsername())
                .password("")
                .authorities(user.getRole().getAuthority())
                .build();
        String refreshToken = jwtService.generateRefreshToken(principal);
        String tokenId = jwtService.extractTokenId(accessToken);

        String clientIp = request.getRemoteAddr();
        sessionService.registerSession(user.getUsername(), user.getRole().name(), tokenId, clientIp);

        long maxAgeSeconds = Math.max(1L, jwtProperties.getRefreshTokenExpiration() / 1000L);
        ResponseCookie refreshCookie = ResponseCookie.from("refreshToken", refreshToken)
                .httpOnly(true)
                .secure(cookieSecure)
                .path("/")
                .maxAge(maxAgeSeconds)
                .sameSite(cookieSameSite)
                .build();
        response.addHeader(HttpHeaders.SET_COOKIE, refreshCookie.toString());

        String tenantId = user.getTenantId() != null ? user.getTenantId() : "default";
        String tenantStatus = tenantRegistryRepository.findById(tenantId)
                .map(reg -> reg.getAccountStatus().name())
                .orElse("ACTIVE");

        String targetUrl = UriComponentsBuilder.fromUriString(baseUrl + "/login")
                .queryParam("oauthToken", accessToken)
                .queryParam("username", user.getUsername())
                .queryParam("role", user.getRole().name())
                .queryParam("tenantId", tenantId)
                .queryParam("tenantStatus", tenantStatus)
                .build()
                .encode()
                .toUriString();

        log.info("OAuth2 login succeeded for user '{}' in tenant '{}'", user.getUsername(), tenantId);
        response.sendRedirect(targetUrl);
    }
}
