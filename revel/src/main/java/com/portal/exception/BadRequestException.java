// File: src/main/java/com/portal/exception/BadRequestException.java
package com.portal.exception;

import org.springframework.http.HttpStatus;

/**
 * Exception for bad request scenarios
 */
public class BadRequestException extends CustomException {
    
    public BadRequestException(String message) {
        super(message, HttpStatus.BAD_REQUEST);
    }
}