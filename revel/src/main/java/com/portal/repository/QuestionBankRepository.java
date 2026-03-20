// File: src/main/java/com/portal/repository/QuestionBankRepository.java
package com.portal.repository;

import com.portal.entity.QuestionBank;
import org.springframework.data.r2dbc.repository.Query;
import org.springframework.data.r2dbc.repository.R2dbcRepository;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;

/**
 * Question Bank Repository
 */
@Repository
public interface QuestionBankRepository extends R2dbcRepository<QuestionBank, Long> {
    
    /**
     * Find questions by category
     */
    Flux<QuestionBank> findByCategory(String category);
    
    /**
     * Find questions by difficulty
     */
    Flux<QuestionBank> findByDifficulty(QuestionBank.Difficulty difficulty);
    
    /**
     * Find questions by category and difficulty
     */
    Flux<QuestionBank> findByCategoryAndDifficulty(String category, QuestionBank.Difficulty difficulty);
    
    /**
     * Get all distinct categories
     */
    @Query("SELECT DISTINCT category FROM question_bank ORDER BY category")
    Flux<String> findAllCategories();
}