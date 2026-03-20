// File: src/main/java/com/portal/service/QuestionBankService.java
package com.portal.service;

import com.portal.dto.response.QuestionBankResponse;
import com.portal.entity.QuestionBank;
import com.portal.repository.QuestionBankRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;

/**
 * Question Bank Service
 * 
 * Provides access to predefined questions for instructors.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class QuestionBankService {
    
    private final QuestionBankRepository questionBankRepository;
    
    /**
     * Get all questions from the bank
     */
    public Flux<QuestionBankResponse> getAllQuestions() {
        return questionBankRepository.findAll()
                .map(QuestionBankResponse::from);
    }
    
    /**
     * Get questions by category
     */
    public Flux<QuestionBankResponse> getQuestionsByCategory(String category) {
        return questionBankRepository.findByCategory(category)
                .map(QuestionBankResponse::from);
    }
    
    /**
     * Get questions by difficulty
     */
    public Flux<QuestionBankResponse> getQuestionsByDifficulty(QuestionBank.Difficulty difficulty) {
        return questionBankRepository.findByDifficulty(difficulty)
                .map(QuestionBankResponse::from);
    }
    
    /**
     * Get all categories
     */
    public Flux<String> getAllCategories() {
        return questionBankRepository.findAllCategories();
    }
}