// File: src/main/java/com/portal/exception/UnauthorizedException.java
package com.portal.exception;

import org.springframework.http.HttpStatus;

/**
 * Exception for unauthorized access scenarios
 */
public class UnauthorizedException extends CustomException {
    
    public UnauthorizedException(String message) {
        super(message, HttpStatus.UNAUTHORIZED);
    }
}