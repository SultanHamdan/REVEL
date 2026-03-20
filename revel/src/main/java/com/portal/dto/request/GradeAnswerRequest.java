// File: src/main/java/com/portal/dto/request/GradeAnswerRequest.java
package com.portal.dto.request;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

/**
 * Grade Answer Request DTO
 * 
 * Used when instructor grades a submission.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class GradeAnswerRequest {
    
    @NotNull(message = "Submission ID is required")
    private Long submissionId;
    
    @NotNull(message = "Grades are required")
    @Size(min = 5, max = 5, message = "Exactly 5 grades are required")
    private List<GradeItem> grades;
    
    /**
     * Individual grade item
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class GradeItem {
        
        @NotNull(message = "Answer ID is required")
        private Long answerId;
        
        @NotNull(message = "Score is required")
        @Min(value = 1, message = "Score must be between 1 and 5")
        @Max(value = 5, message = "Score must be between 1 and 5")
        private Integer score;
        
        private String feedback;  // Optional
    }
}