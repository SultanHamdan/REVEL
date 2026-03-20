// File: src/main/java/com/portal/dto/request/AssignTestRequest.java
package com.portal.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Assign Test Request DTO
 * 
 * Used when assigning a test to a specific student.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AssignTestRequest {
    
    @NotNull(message = "Student ID is required")
    private Long studentId;
}