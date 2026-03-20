// File: src/main/java/com/portal/controller/QuestionBankController.java
package com.portal.controller;

import com.portal.dto.response.ApiResponse;
import com.portal.dto.response.QuestionBankResponse;
import com.portal.entity.QuestionBank;
import com.portal.service.QuestionBankService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

import java.util.List;

/**
 * Provides access to predefined questions.
 * Only accessible by instructors.
 * ------------------------------------------------------------------------
 * Endpoints:
 * - GET /api/question-bank - Get all questions
 * - GET /api/question-bank/categories - Get all categories
 * - GET /api/question-bank/category/{category} - Get by category
 * - GET /api/question-bank/difficulty/{difficulty} - Get by difficulty
 */
@Slf4j
@RestController
@RequestMapping("/api/question-bank")
@RequiredArgsConstructor
public class QuestionBankController {
    
    private final QuestionBankService questionBankService;
    
    /**
     * Get all questions from question bank
     */
    @GetMapping
    public Mono<ResponseEntity<ApiResponse<List<QuestionBankResponse>>>> getAllQuestions() {
        return questionBankService.getAllQuestions()
                .collectList()
                .map(questions -> ResponseEntity.ok(ApiResponse.success(questions)));
    }
    
    /**
     * Get all question categories
     */
    @GetMapping("/categories")
    public Mono<ResponseEntity<ApiResponse<List<String>>>> getAllCategories() {
        return questionBankService.getAllCategories()
                .collectList()
                .map(categories -> ResponseEntity.ok(ApiResponse.success(categories)));
    }
    
    /**
     * Get questions by category
     */
    @GetMapping("/category/{category}")
    public Mono<ResponseEntity<ApiResponse<List<QuestionBankResponse>>>> getQuestionsByCategory(
            @PathVariable String category) {
        
        return questionBankService.getQuestionsByCategory(category)
                .collectList()
                .map(questions -> ResponseEntity.ok(ApiResponse.success(questions)));
    }
    
    /**
     * Get questions by difficulty
     */
    @GetMapping("/difficulty/{difficulty}")
    public Mono<ResponseEntity<ApiResponse<List<QuestionBankResponse>>>> getQuestionsByDifficulty(
            @PathVariable QuestionBank.Difficulty difficulty) {
        
        return questionBankService.getQuestionsByDifficulty(difficulty)
                .collectList()
                .map(questions -> ResponseEntity.ok(ApiResponse.success(questions)));
    }
}