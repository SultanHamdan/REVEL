// File: src/main/java/com/portal/service/AuthService.java
package com.portal.service;

import com.portal.dto.request.LoginRequest;
import com.portal.dto.request.RegisterRequest;
import com.portal.dto.response.AuthResponse;
import com.portal.entity.User;
import com.portal.exception.BadRequestException;
import com.portal.exception.UnauthorizedException;
import com.portal.repository.UserRepository;
import com.portal.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

import java.time.LocalDateTime;

/**
 * Authentication Service
 * 
 * Handles user authentication and registration.
 * 
 * Key Operations:
 * 1. Login: Validate credentials, generate JWT
 * 2. Register: Create new user with encoded password
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    
    /**
     * Authenticate user and return JWT token
     * 
     * Flow:
     * 1. Find user by email
     * 2. Verify password
     * 3. Generate JWT token
     * 4. Return AuthResponse
     * 
     * @param request Login credentials
     * @return Mono<AuthResponse> with JWT token
     */
    public Mono<AuthResponse> login(LoginRequest request) {
        log.info("Login attempt for user: {}", request.getEmail());
        
        return userRepository.findByEmail(request.getEmail())
                .switchIfEmpty(Mono.error(new UnauthorizedException("Invalid credentials")))
                .filter(user -> passwordEncoder.matches(request.getPassword(), user.getPassword()))
                .switchIfEmpty(Mono.error(new UnauthorizedException("Invalid credentials")))
                .map(user -> {
                    String token = jwtUtil.generateToken(user);
                    log.info("User {} logged in successfully", user.getEmail());
                    return AuthResponse.of(token, user);
                });
    }
    
    /**
     * Register new user
     * 
     * Flow:
     * 1. Check if email already exists
     * 2. Encode password
     * 3. Save user
     * 4. Generate JWT token
     * 5. Return AuthResponse
     * 
     * @param request Registration details
     * @return Mono<AuthResponse> with JWT token
     */
    public Mono<AuthResponse> register(RegisterRequest request) {
        log.info("Registration attempt for email: {}", request.getEmail());
        
        return userRepository.existsByEmail(request.getEmail())
                .flatMap(exists -> {
                    if (exists) {
                        return Mono.error(new BadRequestException("Email already registered"));
                    }
                    
                    User user = User.builder()
                            .email(request.getEmail())
                            .password(passwordEncoder.encode(request.getPassword()))
                            .fullName(request.getFullName())
                            .role(request.getRole())
                            .createdAt(LocalDateTime.now())
                            .updatedAt(LocalDateTime.now())
                            .build();
                    
                    return userRepository.save(user);
                })
                .map(savedUser -> {
                    String token = jwtUtil.generateToken(savedUser);
                    log.info("User {} registered successfully", savedUser.getEmail());
                    return AuthResponse.of(token, savedUser);
                });
    }
}