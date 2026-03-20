// File: src/main/java/com/portal/entity/Test.java
package com.portal.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.relational.core.mapping.Column;
import org.springframework.data.relational.core.mapping.Table;
import java.time.LocalDateTime;

/**
 * Test Entity
 * 
 * Represents a programming test/assignment.
 * 
 * Status Flow:
 * CREATED -> Test is created by instructor (no questions yet)
 * ASSIGNED -> Test is assigned to a student with all 5 questions
 * SUBMITTED -> Student has submitted answers
 * GRADED -> Instructor has graded all answers
 * PUBLISHED -> Result is visible to student
 * 
 * Business Rules:
 * - One test is assigned to exactly one student
 * - Test must have exactly 5 questions before assignment
 * - Test expires within 24 hours of creation
 * - Student cannot access expired test
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table("tests")
public class Test {
    
    @Id
    private Long id;
    
    @Column("title")
    private String title;
    
    @Column("description")
    private String description;
    
    @Column("instructor_id")
    private Long instructorId;
    
    @Column("student_id")
    private Long studentId;
    
    @Column("expiry_time")
    private LocalDateTime expiryTime;
    
    @Column("status")
    private TestStatus status;
    
    @CreatedDate
    @Column("created_at")
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    @Column("updated_at")
    private LocalDateTime updatedAt;
    
    /**
     * Test status enumeration
     */
    public enum TestStatus {
        CREATED,    // Just created, no questions added yet
        ASSIGNED,   // Assigned to student with all questions
        SUBMITTED,  // Student has submitted answers
        GRADED,     // Instructor has graded
        PUBLISHED   // Result is published to student
    }
    
    /**
     * Check if test is expired
     */
    public boolean isExpired() {
        return LocalDateTime.now().isAfter(this.expiryTime);
    }
    
    /**
     * Check if test can be submitted
     */
    public boolean canBeSubmitted() {
        return this.status == TestStatus.ASSIGNED && !isExpired();
    }
}