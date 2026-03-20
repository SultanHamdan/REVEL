// File: src/main/java/com/portal/repository/QuestionRepository.java
package com.portal.repository;

import com.portal.entity.Question;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

/**
 * Question Repository
 */
@Repository
public interface QuestionRepository extends R2dbcRepository<Question, Long> {
    
    /**
     * Find all questions for a test
     */
    Flux<Question> findByTestIdOrderByQuestionOrder(Long testId);
    
    /**
     * Count questions in a test
     */
    Mono<Long> countByTestId(Long testId);
    
    /**
     * Check if question order exists for test
     */
    Mono<Boolean> existsByTestIdAndQuestionOrder(Long testId, Integer questionOrder);
    
    /**
     * Delete all questions for a test
     */
    Mono<Void> deleteByTestId(Long testId);
}