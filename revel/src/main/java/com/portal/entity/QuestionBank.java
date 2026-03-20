// File: src/main/java/com/portal/entity/QuestionBank.java
package com.portal.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.relational.core.mapping.Column;
import org.springframework.data.relational.core.mapping.Table;
import java.time.LocalDateTime;

/**
 * QuestionBank Entity
 * 
 * Represents predefined questions that instructors can pick from.
 * This serves as a repository of standard programming questions.
 * 
 * Business Logic:
 * - Questions are categorized (Strings, Arrays, Trees, etc.)
 * - Each question has a difficulty level
 * - Instructors can select from this bank when creating tests
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table("question_bank")
public class QuestionBank {
    
    @Id
    private Long id;
    
    @Column("question_text")
    private String questionText;
    
    @Column("category")
    private String category;
    
    @Column("difficulty")
    private Difficulty difficulty;
    
    @CreatedDate
    @Column("created_at")
    private LocalDateTime createdAt;
    
    /**
     * Difficulty levels for questions
     */
    public enum Difficulty {
        EASY,
        MEDIUM,
        HARD
    }
}