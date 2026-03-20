// File: src/main/java/com/portal/dto/response/AnswerResponse.java
package com.portal.dto.response;

import com.portal.entity.Answer;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Answer Response DTO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AnswerResponse {
    
    private Long id;
    private Long questionId;
    private String questionText;
    private Integer questionOrder;
    private String answerText;
    private Integer score;
    private String feedback;
    private Boolean isGraded;
    
    public static AnswerResponse from(Answer answer) {
        return AnswerResponse.builder()
                .id(answer.getId())
                .questionId(answer.getQuestionId())
                .answerText(answer.getAnswerText())
                .score(answer.getScore())
                .feedback(answer.getFeedback())
                .isGraded(answer.isGraded())
                .build();
    }
}