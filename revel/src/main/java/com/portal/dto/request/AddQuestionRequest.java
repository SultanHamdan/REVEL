// File: src/main/java/com/portal/dto/request/AddQuestionRequest.java
package com.portal.dto.request;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Add Question Request DTO
 * 
 * Used when adding questions to a test.
 * 
 * Two modes:
 * 1. From Question Bank: Provide bankQuestionId
 * 2. Custom Question: Provide questionText
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AddQuestionRequest {
    
    @NotNull(message = "Test ID is required")
    private Long testId;
    
    @NotNull(message = "Question order is required")
    @Min(value = 1, message = "Question order must be between 1 and 5")
    @Max(value = 5, message = "Question order must be between 1 and 5")
    private Integer questionOrder;
    
    // For custom questions
    private String questionText;
    
    // For questions from bank
    private Long bankQuestionId;
}