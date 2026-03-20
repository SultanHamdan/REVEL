// File: src/main/java/com/portal/config/SecurityConfig.java
package com.portal.config;

import com.portal.security.AuthenticationManager;
import com.portal.security.SecurityContextRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.annotation.method.configuration.EnableReactiveMethodSecurity;
import org.springframework.security.config.annotation.web.reactive.EnableWebFluxSecurity;
import org.springframework.security.config.web.server.ServerHttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.server.SecurityWebFilterChain;
import reactor.core.publisher.Mono;

/**
 * This class configures Spring Security for our WebFlux application.
 * *    - All other endpoints require authentication
 * -------------------------------------------------------------------------
 * 1. SecurityWebFilterChain
 *    - Defines the security filter chain for WebFlux
 *    - Uses reactive patterns (Mono/Flux)
 * --------------------------------------------------------------------------
 * 2. JWT Authentication Flow:
 *    - Client sends JWT token in Authorization header
 *    - SecurityContextRepository extracts and validates token
 *    - AuthenticationManager creates authenticated principal
 *    - SecurityContext is populated for the request
 */
@Configuration
@EnableWebFluxSecurity
@EnableReactiveMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final AuthenticationManager authenticationManager;
    private final SecurityContextRepository securityContextRepository;

    /**
     * BCrypt is a strong hashing algorithm that:
     * - Automatically handles salting
     * - Is computationally expensive (resistant to brute force)
     * - Widely used and well-tested
     */
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    /**
     * Main security configuration
     */
    @Bean
    public SecurityWebFilterChain securityWebFilterChain(ServerHttpSecurity http) {
        return http
                // Disable CSRF (not needed for stateless JWT auth)
                .csrf(ServerHttpSecurity.CsrfSpec::disable)
                
                // Disable form login (we use JWT)
                .formLogin(ServerHttpSecurity.FormLoginSpec::disable)
                
                // Disable HTTP Basic auth
                .httpBasic(ServerHttpSecurity.HttpBasicSpec::disable)
                
                // Set custom authentication manager and context repository
                .authenticationManager(authenticationManager)
                .securityContextRepository(securityContextRepository)
                
                // Handle authentication errors
                .exceptionHandling(exceptionHandling -> exceptionHandling
                        .authenticationEntryPoint((exchange, ex) -> 
                            Mono.fromRunnable(() -> 
                                exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED)))
                        .accessDeniedHandler((exchange, denied) -> 
                            Mono.fromRunnable(() -> 
                                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN)))
                )
                
                // Configure endpoint authorization
                .authorizeExchange(exchanges -> exchanges
                        // Public endpoints
                        .pathMatchers("/api/auth/**").permitAll()
                        .pathMatchers(HttpMethod.OPTIONS).permitAll()
                        
                        // Instructor-only endpoints
                        .pathMatchers("/api/instructor/**").hasRole("INSTRUCTOR")
                        
                        // Student-only endpoints
                        .pathMatchers("/api/student/**").hasRole("STUDENT")
                        
                        // Question bank is accessible to instructors
                        .pathMatchers("/api/question-bank/**").hasRole("INSTRUCTOR")
                        
                        // All other endpoints require authentication
                        .anyExchange().authenticated()
                )
                .build();
    }
}