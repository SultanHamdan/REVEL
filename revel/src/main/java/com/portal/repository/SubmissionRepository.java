// File: src/main/java/com/portal/repository/SubmissionRepository.java
package com.portal.repository;

import com.portal.entity.Submission;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

/**
 * Submission Repository
 */
@Repository
public interface SubmissionRepository extends R2dbcRepository<Submission, Long> {
    
    /**
     * Find submission by test ID
     */
    Mono<Submission> findByTestId(Long testId);
    
    /**
     * Find all submissions by student
     */
    Flux<Submission> findByStudentId(Long studentId);
    
    /**
     * Check if submission exists for test
     */
    Mono<Boolean> existsByTestId(Long testId);
}