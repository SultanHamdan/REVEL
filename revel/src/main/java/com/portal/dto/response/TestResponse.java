// File: src/main/java/com/portal/dto/response/TestResponse.java
package com.portal.dto.response;

import com.portal.entity.Test;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Test Response DTO
 * 
 * Contains test information with related data.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TestResponse {
    
    private Long id;
    private String title;
    private String description;
    private Long instructorId;
    private String instructorName;
    private Long studentId;
    private String studentName;
    private LocalDateTime expiryTime;
    private Test.TestStatus status;
    private boolean isExpired;
    private LocalDateTime createdAt;
    private List<QuestionResponse> questions;
    
    /**
     * Create from Test entity
     */
    public static TestResponse from(Test test) {
        return TestResponse.builder()
                .id(test.getId())
                .title(test.getTitle())
                .description(test.getDescription())
                .instructorId(test.getInstructorId())
                .studentId(test.getStudentId())
                .expiryTime(test.getExpiryTime())
                .status(test.getStatus())
                .isExpired(test.isExpired())
                .createdAt(test.getCreatedAt())
                .build();
    }
}