// File: src/main/java/com/portal/controller/AuthController.java
package com.portal.controller;

import com.portal.dto.request.LoginRequest;
import com.portal.dto.request.RegisterRequest;
import com.portal.dto.response.ApiResponse;
import com.portal.dto.response.AuthResponse;
import com.portal.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

/**
 * User authentication endpoints.
 * These endpoints are PUBLIC.
 * 
 * Endpoints:
 * - POST /api/auth/login - User login
 * - POST /api/auth/register - User registration
 */
@Slf4j
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    
    private final AuthService authService;
    
    /**
     * @return JWT token and user info
     */
    @PostMapping("/login")
    public Mono<ResponseEntity<ApiResponse<AuthResponse>>> login(
            @Valid @RequestBody LoginRequest request) {
        
        log.info("Login request received for: {}", request.getEmail());
        
        return authService.login(request)
                .map(authResponse -> ResponseEntity.ok(
                        ApiResponse.success("Login successful", authResponse)))
                .onErrorResume(e -> Mono.just(ResponseEntity
                        .status(HttpStatus.UNAUTHORIZED)
                        .body(ApiResponse.error(e.getMessage()))));
    }
    
    /**
     * @return JWT token and user info
     */
    @PostMapping("/register")
    public Mono<ResponseEntity<ApiResponse<AuthResponse>>> register(
            @Valid @RequestBody RegisterRequest request) {
        
        log.info("Registration request received for: {}", request.getEmail());
        
        return authService.register(request)
                .map(authResponse -> ResponseEntity
                        .status(HttpStatus.CREATED)
                        .body(ApiResponse.success("Registration successful", authResponse)))
                .onErrorResume(e -> Mono.just(ResponseEntity
                        .badRequest()
                        .body(ApiResponse.error(e.getMessage()))));
    }
}