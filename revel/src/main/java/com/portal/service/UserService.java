// File: src/main/java/com/portal/service/UserService.java
package com.portal.service;

import com.portal.dto.response.UserResponse;
import com.portal.entity.User;
import com.portal.exception.ResourceNotFoundException;
import com.portal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

/**
 * User Service
 * 
 * Handles user-related operations.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class UserService {
    
    private final UserRepository userRepository;
    
    /**
     * Get user by ID
     */
    public Mono<User> getUserById(Long id) {
        return userRepository.findById(id)
                .switchIfEmpty(Mono.error(new ResourceNotFoundException("User", id)));
    }
    
    /**
     * Get user by email
     */
    public Mono<User> getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .switchIfEmpty(Mono.error(new ResourceNotFoundException("User not found with email: " + email)));
    }
    
    /**
     * Get all students
     * Used by instructors to assign tests
     */
    public Flux<UserResponse> getAllStudents() {
        return userRepository.findAllStudents()
                .map(UserResponse::from);
    }
    
    /**
     * Verify user is a student
     */
    public Mono<User> verifyStudent(Long userId) {
        return getUserById(userId)
                .filter(user -> user.getRole() == User.Role.STUDENT)
                .switchIfEmpty(Mono.error(
                        new ResourceNotFoundException("Student not found with id: " + userId)));
    }
}