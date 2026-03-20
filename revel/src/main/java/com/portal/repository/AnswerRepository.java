// File: src/main/java/com/portal/repository/AnswerRepository.java
package com.portal.repository;

import com.portal.entity.Answer;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

/**
 * Answer Repository
 */
@Repository
public interface AnswerRepository extends R2dbcRepository<Answer, Long> {
    
    /**
     * Find all answers for a submission
     */
    Flux<Answer> findBySubmissionId(Long submissionId);
    
    /**
     * Calculate total score for a submission
     */
    @Query("SELECT COALESCE(SUM(score), 0) FROM answers WHERE submission_id = :submissionId")
    Mono<Integer> calculateTotalScore(Long submissionId);
    
    /**
     * Check if all answers are graded
     */
    @Query("SELECT COUNT(*) = 0 FROM answers WHERE submission_id = :submissionId AND score IS NULL")
    Mono<Boolean> areAllAnswersGraded(Long submissionId);
}