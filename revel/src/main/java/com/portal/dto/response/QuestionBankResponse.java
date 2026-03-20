// File: src/main/java/com/portal/dto/response/QuestionBankResponse.java
package com.portal.dto.response;

import com.portal.entity.QuestionBank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Question Bank Response DTO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QuestionBankResponse {
    
    private Long id;
    private String questionText;
    private String category;
    private QuestionBank.Difficulty difficulty;
    
    public static QuestionBankResponse from(QuestionBank question) {
        return QuestionBankResponse.builder()
                .id(question.getId())
                .questionText(question.getQuestionText())
                .category(question.getCategory())
                .difficulty(question.getDifficulty())
                .build();
    }
}