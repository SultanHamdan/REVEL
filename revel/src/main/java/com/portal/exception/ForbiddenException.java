// File: src/main/java/com/portal/exception/ForbiddenException.java
package com.portal.exception;

import org.springframework.http.HttpStatus;

/**
 * Exception for forbidden access scenarios
 */
public class ForbiddenException extends CustomException {
    
    public ForbiddenException(String message) {
        super(message, HttpStatus.FORBIDDEN);
    }
}