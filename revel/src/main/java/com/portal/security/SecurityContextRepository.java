// File: src/main/java/com/portal/security/SecurityContextRepository.java
package com.portal.security;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextImpl;
import org.springframework.security.web.server.context.ServerSecurityContextRepository;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

/**
 * Security Context Repository
 * 
 * This component extracts JWT from requests and loads security context.
 * 
 * Flow:
 * 1. Request arrives
 * 2. Extract Authorization header
 * 3. Remove "Bearer " prefix
 * 4. Pass token to AuthenticationManager
 * 5. Populate SecurityContext with authenticated user
 * 
 * Authorization Header Format:
 * Authorization: Bearer <jwt_token>
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class SecurityContextRepository implements ServerSecurityContextRepository {
    
    private static final String BEARER_PREFIX = "Bearer ";
    
    private final AuthenticationManager authenticationManager;
    
    /**
     * Save is not used in stateless JWT authentication
     */
    @Override
    public Mono<Void> save(ServerWebExchange exchange, SecurityContext context) {
        return Mono.empty();
    }
    
    /**
     * Load security context from request
     * 
     * @param exchange The server web exchange containing the request
     * @return Mono<SecurityContext> containing authenticated user
     */
    @Override
    public Mono<SecurityContext> load(ServerWebExchange exchange) {
        String path = exchange.getRequest().getPath().value();
        log.debug("Loading security context for path: {}", path);
        
        return Mono.justOrEmpty(exchange.getRequest().getHeaders().getFirst(HttpHeaders.AUTHORIZATION))
                .filter(header -> header.startsWith(BEARER_PREFIX))
                .map(header -> header.substring(BEARER_PREFIX.length()))
                .flatMap(token -> {
                    log.debug("Found JWT token, attempting authentication");
                    
                    // Create authentication token with JWT
                    UsernamePasswordAuthenticationToken auth = 
                            new UsernamePasswordAuthenticationToken(token, token);
                    
                    return authenticationManager.authenticate(auth)
                            .map(SecurityContextImpl::new);
                });
    }
}