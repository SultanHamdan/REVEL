// File: src/main/java/com/portal/repository/UserRepository.java
package com.portal.repository;

import com.portal.entity.User;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

/**
 * User Repository
 * 
 * R2dbcRepository provides:
 * - findById, findAll, save, delete (basic CRUD)
 * - Returns Mono/Flux for reactive operations
 * 
 * Custom queries use @Query annotation with native SQL
 */
@Repository
public interface UserRepository extends R2dbcRepository<User, Long> {
    
    /**
     * Find user by email
     * Used for authentication
     */
    Mono<User> findByEmail(String email);
    
    /**
     * Check if email exists
     * Used for registration validation
     */
    Mono<Boolean> existsByEmail(String email);
    
    /**
     * Find all students
     * Used for instructor to assign tests
     */
    @Query("SELECT * FROM users WHERE role = 'STUDENT'")
    Flux<User> findAllStudents();
    
    /**
     * Find all instructors
     */
    @Query("SELECT * FROM users WHERE role = 'INSTRUCTOR'")
    Flux<User> findAllInstructors();
}