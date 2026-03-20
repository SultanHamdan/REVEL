// File: src/main/java/com/portal/exception/ResourceNotFoundException.java
package com.portal.exception;

import org.springframework.http.HttpStatus;

/**
 * Exception for resource not found scenarios
 */
public class ResourceNotFoundException extends CustomException {
    
    public ResourceNotFoundException(String message) {
        super(message, HttpStatus.NOT_FOUND);
    }
    
    public ResourceNotFoundException(String resource, Long id) {
        super(String.format("%s with id %d not found", resource, id), HttpStatus.NOT_FOUND);
    }
}