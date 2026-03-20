// File: src/main/java/com/portal/dto/response/QuestionResponse.java
package com.portal.dto.response;

import com.portal.entity.Question;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Question Response DTO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QuestionResponse {
    
    private Long id;
    private Long testId;
    private String questionText;
    private Integer questionOrder;
    private Boolean isFromBank;
    
    public static QuestionResponse from(Question question) {
        return QuestionResponse.builder()
                .id(question.getId())
                .testId(question.getTestId())
                .questionText(question.getQuestionText())
                .questionOrder(question.getQuestionOrder())
                .isFromBank(question.getIsFromBank())
                .build();
    }
}