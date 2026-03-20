// File: src/main/java/com/portal/dto/request/CreateTestRequest.java
package com.portal.dto.request;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Create Test Request DTO
 * 
 * Used when instructor creates a new test.
 * 
 * Business Rules:
 * - Expiry hours must be between 1 and 24
 * - Student ID is optional at creation time
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateTestRequest {
    
    @NotBlank(message = "Title is required")
    @Size(max = 255, message = "Title cannot exceed 255 characters")
    private String title;
    
    private String description;
    
    private Long studentId;  // Optional at creation
    
    @NotNull(message = "Expiry hours is required")
    @Min(value = 1, message = "Expiry must be at least 1 hour")
    @Max(value = 24, message = "Expiry cannot exceed 24 hours")
    private Integer expiryHours;
}