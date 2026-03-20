// File: src/main/java/com/portal/repository/TestRepository.java
package com.portal.repository;

import com.portal.entity.Test;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

/**
 * Test Repository
 */
@Repository
public interface TestRepository extends R2dbcRepository<Test, Long> {
    
    /**
     * Find all tests created by an instructor
     */
    Flux<Test> findByInstructorId(Long instructorId);
    
    /**
     * Find all tests assigned to a student
     */
    Flux<Test> findByStudentId(Long studentId);
    
    /**
     * Find tests by instructor and status
     */
    Flux<Test> findByInstructorIdAndStatus(Long instructorId, Test.TestStatus status);
    
    /**
     * Find test by student and status
     */
    Flux<Test> findByStudentIdAndStatus(Long studentId, Test.TestStatus status);
    
    /**
     * Check if student has active (non-expired, assigned) test
     */
    @Query("SELECT * FROM tests WHERE student_id = :studentId AND status = 'ASSIGNED' AND expiry_time > NOW()")
    Mono<Test> findActiveTestForStudent(Long studentId);
    
    /**
     * Find submitted tests for instructor (pending grading)
     */
    @Query("SELECT * FROM tests WHERE instructor_id = :instructorId AND status = 'SUBMITTED'")
    Flux<Test> findSubmittedTestsForInstructor(Long instructorId);
}