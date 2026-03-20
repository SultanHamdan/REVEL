// File: src/main/java/com/portal/dto/request/SubmitAnswerRequest.java
package com.portal.dto.request;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

/**
 * Submit Answer Request DTO
 * 
 * Used when student submits answers for a test.
 * Contains answers for all 5 questions.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SubmitAnswerRequest {
    
    @NotNull(message = "Test ID is required")
    private Long testId;
    
    @NotNull(message = "Answers are required")
    @Size(min = 5, max = 5, message = "Exactly 5 answers are required")
    private List<AnswerItem> answers;
    
    /**
     * Individual answer item
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AnswerItem {
        
        @NotNull(message = "Question ID is required")
        private Long questionId;
        
        @NotBlank(message = "Answer text is required")
        private String answerText;
    }
}