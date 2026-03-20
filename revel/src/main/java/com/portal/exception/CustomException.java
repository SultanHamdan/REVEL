// File: src/main/java/com/portal/exception/CustomException.java
package com.portal.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

/**
 * Base Custom Exception
 * 
 * All custom exceptions extend this class.
 */
@Getter
public class CustomException extends RuntimeException {
    
    private final HttpStatus status;
    
    public CustomException(String message, HttpStatus status) {
        super(message);
        this.status = status;
    }
}