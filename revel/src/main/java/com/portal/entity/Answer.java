// File: src/main/java/com/portal/entity/Answer.java
package com.portal.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.relational.core.mapping.Column;
import org.springframework.data.relational.core.mapping.Table;
import java.time.LocalDateTime;

/**
 * Answer Entity
 * 
 * Represents a student's answer to a specific question.
 * 
 * Business Rules:
 * - One answer per question per submission
 * - Score must be between 1 and 5
 * - Score is null until graded by instructor
 * - Feedback is optional
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table("answers")
public class Answer {
    
    @Id
    private Long id;
    
    @Column("submission_id")
    private Long submissionId;
    
    @Column("question_id")
    private Long questionId;
    
    @Column("answer_text")
    private String answerText;
    
    @Column("score")
    private Integer score;  // 1 to 5
    
    @Column("feedback")
    private String feedback;
    
    @CreatedDate
    @Column("created_at")
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    @Column("updated_at")
    private LocalDateTime updatedAt;
    
    /**
     * Check if answer has been graded
     */
    public boolean isGraded() {
        return this.score != null;
    }
}