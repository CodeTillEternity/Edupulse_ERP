package com.erp.auth.service;

import com.erp.auth.entity.AppUser;
import com.erp.auth.model.UserPrincipal;
import com.erp.auth.repository.UserRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    public CustomUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        AppUser user = userRepository.findGlobalByUsernameOrEmailIgnoreCase(username)
                .or(() -> userRepository.findByUsernameIgnoreCase(username))
                .or(() -> userRepository.findByEmailIgnoreCase(username))
                .orElseThrow(() -> new UsernameNotFoundException("User not found with identifier: " + username));
        
        return new UserPrincipal(
                user.getId(),
                user.getUsername(),
                user.getPassword(),
                user.getEmail(),
                user.getRole(),
                user.getRole().getPermissions(),
                user.isEnabled(),
                user.getTenantId()
        );
    }

    public UserDetails loadUserByUsernameAndTenantId(String username, String tenantId) throws UsernameNotFoundException {
        AppUser user = userRepository.findGlobalByUsernameOrEmailAndTenantIdIgnoreCase(username, tenantId)
                .or(() -> userRepository.findByUsernameIgnoreCaseAndTenantId(username, tenantId))
                .or(() -> userRepository.findByEmailIgnoreCaseAndTenantId(username, tenantId))
                .orElseThrow(() -> new UsernameNotFoundException(
                        "User not found with identifier '" + username + "' in tenant '" + tenantId + "'"));

        return new UserPrincipal(
                user.getId(),
                user.getUsername(),
                user.getPassword(),
                user.getEmail(),
                user.getRole(),
                user.getRole().getPermissions(),
                user.isEnabled(),
                user.getTenantId()
        );
    }
}
