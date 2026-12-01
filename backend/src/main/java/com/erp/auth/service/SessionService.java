package com.erp.auth.service;

import com.erp.multitenancy.TenantContext;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;
import java.util.Date;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class SessionService {

    private static final Logger log = LoggerFactory.getLogger(SessionService.class);
    private static final String REVOKED_KEY_PREFIX = "edupulse:revoked_token:";
    private static final String SESSION_KEY_PREFIX = "edupulse:session:";
    private static final Duration DEFAULT_SESSION_TTL = Duration.ofHours(24);

    private final StringRedisTemplate redisTemplate;

    // Fallback in-memory stores when Redis is unavailable (e.g. unit tests / local H2 dev)
    private final Map<String, Date> revokedTokens = new ConcurrentHashMap<>();
    private final Map<String, UserSessionInfo> activeSessions = new ConcurrentHashMap<>();

    public SessionService() {
        this.redisTemplate = null;
    }

    @Autowired
    public SessionService(@Autowired(required = false) StringRedisTemplate redisTemplate) {
        this.redisTemplate = redisTemplate;
    }

    public record UserSessionInfo(
            String username,
            String role,
            String tokenId,
            String clientIp,
            Instant createdAt,
            Instant lastAccessedAt
    ) {
        public UserSessionInfo withLastAccessedAt(Instant now) {
            return new UserSessionInfo(username, role, tokenId, clientIp, createdAt, now);
        }
    }

    private String sessionKey(String username) {
        String tenant = TenantContext.getTenantId();
        String tenantPart = (tenant != null && !tenant.isBlank()) ? tenant.trim().toLowerCase() : "default";
        return tenantPart + ":" + username.toLowerCase();
    }

    public void registerSession(String username, String role, String tokenId, String clientIp) {
        if (username == null) return;
        Instant now = Instant.now();
        String key = sessionKey(username);
        UserSessionInfo info = new UserSessionInfo(username, role, tokenId, clientIp, now, now);
        activeSessions.put(key, info);
        if (redisTemplate != null) {
            try {
                redisTemplate.opsForValue().set(SESSION_KEY_PREFIX + key, tokenId != null ? tokenId : "active", DEFAULT_SESSION_TTL);
            } catch (Exception ex) {
                log.debug("Redis session store unavailable, using local map: {}", ex.getMessage());
            }
        }
        log.info("Session created for key={}, tokenId={}", key, tokenId);
    }

    public void updateSessionAccess(String username) {
        if (username != null) {
            String key = sessionKey(username);
            activeSessions.computeIfPresent(key, (k, session) -> session.withLastAccessedAt(Instant.now()));
            if (redisTemplate != null) {
                try {
                    redisTemplate.expire(SESSION_KEY_PREFIX + key, DEFAULT_SESSION_TTL);
                } catch (Exception ignored) {
                }
            }
        }
    }

    public void revokeToken(String tokenId, Date expiry) {
        if (tokenId == null) return;
        Date effectiveExpiry = expiry != null ? expiry : new Date(System.currentTimeMillis() + 86400000L);
        revokedTokens.put(tokenId, effectiveExpiry);
        if (redisTemplate != null) {
            try {
                long ttlMs = Math.max(1000L, effectiveExpiry.getTime() - System.currentTimeMillis());
                redisTemplate.opsForValue().set(REVOKED_KEY_PREFIX + tokenId, "1", Duration.ofMillis(ttlMs));
            } catch (Exception ex) {
                log.debug("Redis token revocation unavailable, using local map: {}", ex.getMessage());
            }
        }
        log.info("Token revoked: tokenId={}", tokenId);
    }

    public boolean isTokenRevoked(String tokenId) {
        if (tokenId == null) {
            return false;
        }
        if (redisTemplate != null) {
            try {
                Boolean exists = redisTemplate.hasKey(REVOKED_KEY_PREFIX + tokenId);
                if (Boolean.TRUE.equals(exists)) {
                    return true;
                }
            } catch (Exception ex) {
                log.debug("Redis token revocation lookup failed: {}", ex.getMessage());
            }
        }
        Date expiry = revokedTokens.get(tokenId);
        if (expiry == null) {
            return false;
        }
        if (expiry.before(new Date())) {
            revokedTokens.remove(tokenId);
            return false;
        }
        return true;
    }

    public void invalidateSession(String username) {
        if (username != null) {
            String key = sessionKey(username);
            UserSessionInfo session = activeSessions.remove(key);
            if (session != null && session.tokenId() != null) {
                revokeToken(session.tokenId(), new Date(System.currentTimeMillis() + 86400000L));
            }
            if (redisTemplate != null) {
                try {
                    String tokenId = redisTemplate.opsForValue().get(SESSION_KEY_PREFIX + key);
                    if (tokenId != null && !"active".equals(tokenId)) {
                        revokeToken(tokenId, new Date(System.currentTimeMillis() + 86400000L));
                    }
                    redisTemplate.delete(SESSION_KEY_PREFIX + key);
                } catch (Exception ignored) {
                }
            }
            log.info("Session invalidated for key={}", key);
        }
    }

    public boolean isSessionValid(String username) {
        if (username == null) return false;
        String key = sessionKey(username);
        if (activeSessions.containsKey(key)) return true;
        if (redisTemplate != null) {
            try {
                return Boolean.TRUE.equals(redisTemplate.hasKey(SESSION_KEY_PREFIX + key));
            } catch (Exception ignored) {
            }
        }
        return false;
    }

    public UserSessionInfo getSession(String username) {
        if (username == null) {
            return null;
        }
        return activeSessions.get(sessionKey(username));
    }

    public void cleanupExpiredTokens() {
        Date now = new Date();
        revokedTokens.entrySet().removeIf(entry -> entry.getValue().before(now));
    }
}
