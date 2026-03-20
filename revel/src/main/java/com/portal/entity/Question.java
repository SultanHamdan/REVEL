// File: src/main/java/com/portal/entity/Question.java
package com.portal.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.relational.core.mapping.Column;
import org.springframework.data.relational.core.mapping.Table;
import java.time.LocalDateTime;

/**
 * Question Entity
 * 
 * Represents a question within a test.
 * 
 * Business Rules:
 * - Each test has exactly 5 questions
 * - Questions are ordered (1-5)
 * - Can be from question bank or custom created
 * - Question order is unique per test
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table("questions")
public class Question {
    
    @Id
    private Long id;
    
    @Column("test_id")
    private Long testId;
    
    @Column("question_text")
    private String questionText;
    
    @Column("question_order")
    private Integer questionOrder;  // 1 to 5
    
    @Column("is_from_bank")
    private Boolean isFromBank;
    
    @Column("bank_question_id")
    private Long bankQuestionId;  // If from question bank
    
    @CreatedDate
    @Column("created_at")
    private LocalDateTime createdAt;
}