// File: src/main/java/com/portal/ProgrammingAssignmentPortalApplication.java
package com.portal;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.r2dbc.repository.config.EnableR2dbcRepositories;

/**
 * Key Annotations:
 * - @SpringBootApplication: Combines @Configuration, @EnableAutoConfiguration, @ComponentScan
 * - @EnableR2dbcRepositories: Enables R2DBC repositories for reactive database operations
 */
@SpringBootApplication
@EnableR2dbcRepositories
public class ProgrammingAssignmentPortalApplication {

    public static void main(String[] args) {
        SpringApplication.run(ProgrammingAssignmentPortalApplication.class, args);
    }
}