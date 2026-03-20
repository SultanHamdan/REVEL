// File: src/main/java/com/portal/entity/User.java
package com.portal.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.relational.core.mapping.Column;
import org.springframework.data.relational.core.mapping.Table;
import java.time.LocalDateTime;

/**
 * User Entity
 * 
 * Represents a user in the system (either INSTRUCTOR or STUDENT).
 * 
 * R2DBC Entity Notes:
 * - Unlike JPA, R2DBC entities don't use @Entity annotation
 * - Uses @Table to map to database table
 * - Uses @Column for column mapping
 * - @Id marks the primary key
 * - No lazy loading (R2DBC doesn't support it)
 * 
 * Lombok Annotations:
 * - @Data: Generates getters, setters, toString, equals, hashCode
 * - @Builder: Enables builder pattern for object creation
 * - @NoArgsConstructor: Generates no-argument constructor
 * - @AllArgsConstructor: Generates all-argument constructor
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table("users")
public class User {
    
    @Id
    private Long id;
    
    @Column("email")
    private String email;
    
    @Column("password")
    private String password;
    
    @Column("full_name")
    private String fullName;
    
    @Column("role")
    private Role role;
    
    @CreatedDate
    @Column("created_at")
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    @Column("updated_at")
    private LocalDateTime updatedAt;
    
    /**
     * User roles in the system
     */
    public enum Role {
        INSTRUCTOR,
        STUDENT
    }
}