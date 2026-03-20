// File: src/main/java/com/portal/dto/response/SubmissionResponse.java
package com.portal.dto.response;

import com.portal.entity.Submission;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Submission Response DTO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SubmissionResponse {
    
    private Long id;
    private Long testId;
    private String testTitle;
    private Long studentId;
    private String studentName;
    private LocalDateTime submittedAt;
    private Integer totalScore;
    private Boolean isGraded;
    private LocalDateTime gradedAt;
    private List<AnswerResponse> answers;
    
    public static SubmissionResponse from(Submission submission) {
        return SubmissionResponse.builder()
                .id(submission.getId())
                .testId(submission.getTestId())
                .studentId(submission.getStudentId())
                .submittedAt(submission.getSubmittedAt())
                .totalScore(submission.getTotalScore())
                .isGraded(submission.getIsGraded())
                .gradedAt(submission.getGradedAt())
                .build();
    }
}