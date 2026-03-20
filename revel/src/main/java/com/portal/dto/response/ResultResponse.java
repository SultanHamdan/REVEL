// File: src/main/java/com/portal/dto/response/ResultResponse.java
package com.portal.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Result Response DTO
 * 
 * Contains the complete graded result for a student.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ResultResponse {
    
    private Long testId;
    private String testTitle;
    private String studentName;
    private String instructorName;
    private Integer totalScore;
    private Integer maxPossibleScore;
    private Double percentage;
    private LocalDateTime submittedAt;
    private LocalDateTime gradedAt;
    private List<GradedAnswerResponse> answers;
    
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class GradedAnswerResponse {
        private Integer questionOrder;
        private String questionText;
        private String answerText;
        private Integer score;
        private String feedback;
    }
}