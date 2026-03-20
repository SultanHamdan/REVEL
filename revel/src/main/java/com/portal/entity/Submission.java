// File: src/main/java/com/portal/entity/Submission.java
package com.portal.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Column;
import org.springframework.data.relational.core.mapping.Table;
import java.time.LocalDateTime;

/**
 * Submission Entity
 * 
 * Represents a student's submission for a test.
 * 
 * Business Rules:
 * - One submission per test (one-to-one relationship)
 * - Cannot be edited after creation
 * - Total score is calculated after grading
 * - Score range: 5 (minimum) to 25 (maximum)
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table("submissions")
public class Submission {
    
    @Id
    private Long id;
    
    @Column("test_id")
    private Long testId;
    
    @Column("student_id")
    private Long studentId;
    
    @Column("submitted_at")
    private LocalDateTime submittedAt;
    
    @Column("total_score")
    private Integer totalScore;
    
    @Column("is_graded")
    private Boolean isGraded;
    
    @Column("graded_at")
    private LocalDateTime gradedAt;
    
    @Column("graded_by")
    private Long gradedBy;  // Instructor who graded
}