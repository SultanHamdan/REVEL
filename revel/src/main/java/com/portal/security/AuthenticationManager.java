// File: src/main/java/com/portal/security/AuthenticationManager.java
package com.portal.security;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.ReactiveAuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Component;
import reactor.core.publisher.Mono;

import java.util.Collections;

/**
 * Reactive Authentication Manager
 * 
 * This component is responsible for authenticating users based on JWT tokens.
 * 
 * How it works:
 * 1. Receives Authentication object with JWT token as credentials
 * 2. Validates the token using JwtUtil
 * 3. Extracts user information from token
 * 4. Creates authenticated Authentication object with user details
 * 
 * Spring Security Flow:
 * Request -> SecurityContextRepository -> AuthenticationManager -> Authenticated Request
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class AuthenticationManager implements ReactiveAuthenticationManager {
    
    private final JwtUtil jwtUtil;
    
    /**
     * Authenticate using JWT token
     * 
     * @param authentication Contains JWT token as credentials
     * @return Mono<Authentication> with user details and authorities
     */
    @Override
    public Mono<Authentication> authenticate(Authentication authentication) {
        String token = authentication.getCredentials().toString();
        
        return Mono.just(token)
                .filter(jwtUtil::validateToken)
                .map(validToken -> {
                    String username = jwtUtil.getUsernameFromToken(validToken);
                    String role = jwtUtil.getRoleFromToken(validToken);
                    Long userId = jwtUtil.getUserIdFromToken(validToken);
                    
                    // Create authority with ROLE_ prefix (required by Spring Security)
                    SimpleGrantedAuthority authority = new SimpleGrantedAuthority("ROLE_" + role);
                    
                    // Create authenticated token with user details
                    UsernamePasswordAuthenticationToken authToken = 
                            new UsernamePasswordAuthenticationToken(
                                    username,           // Principal (username)
                                    userId,             // Credentials (user ID)
                                    Collections.singletonList(authority)
                            );
                    
                    log.debug("Authenticated user: {} with role: {}", username, role);
                    return authToken;
                })
                .cast(Authentication.class)
                .switchIfEmpty(Mono.empty());
    }
}