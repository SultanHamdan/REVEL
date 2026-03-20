// File: src/main/java/com/portal/controller/StudentController.java
package com.portal.controller;

import com.portal.dto.request.SubmitAnswerRequest;
import com.portal.dto.response.*;
import com.portal.service.StudentService;
import com.portal.service.SubmissionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

import java.util.List;

/**
 * All endpoints require STUDENT role.
 * 
 * Endpoints:
 * - GET /api/student/tests - Get all assigned tests
 * - GET /api/student/tests/active - Get current active test
 * - GET /api/student/tests/{id} - Get test details
 * ------------------------------------------------------------
 * - POST /api/student/tests/submit - Submit answers
 * ------------------------------------------------------------
 * - GET /api/student/tests/{id}/result - Get result
 */
@Slf4j
@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
public class StudentController {
    
    private final StudentService studentService;
    private final SubmissionService submissionService;
    
    /**
     * Extract student ID from authentication
     */
    private Long getStudentId(Authentication auth) {
        return (Long) auth.getCredentials();
    }
    
    // ==================== TEST ACCESS ====================
    
    /**
     * Get all tests assigned to student
     */
    @GetMapping("/tests")
    public Mono<ResponseEntity<ApiResponse<List<TestResponse>>>> getAssignedTests(
            Authentication auth) {
        
        Long studentId = getStudentId(auth);
        
        return studentService.getAssignedTests(studentId)
                .collectList()
                .map(tests -> ResponseEntity.ok(ApiResponse.success(tests)));
    }
    
    /**
     * Get current active (non-expired) test
     */
    @GetMapping("/tests/active")
    public Mono<ResponseEntity<ApiResponse<TestResponse>>> getActiveTest(
            Authentication auth) {
        
        Long studentId = getStudentId(auth);
        
        return studentService.getActiveTest(studentId)
                .map(test -> ResponseEntity.ok(ApiResponse.success(test)));
    }
    
    /**
     * Get test by ID
     */
    @GetMapping("/tests/{id}")
    public Mono<ResponseEntity<ApiResponse<TestResponse>>> getTestById(
            @PathVariable Long id,
            Authentication auth) {
        
        Long studentId = getStudentId(auth);
        
        return studentService.getTestById(id, studentId)
                .map(test -> ResponseEntity.ok(ApiResponse.success(test)));
    }
    
    // ==================== SUBMISSION ====================
    
    /**
     * Submit answers for a test
     */
    @PostMapping("/tests/submit")
    public Mono<ResponseEntity<ApiResponse<SubmissionResponse>>> submitAnswers(
            @Valid @RequestBody SubmitAnswerRequest request,
            Authentication auth) {
        
        Long studentId = getStudentId(auth);
        log.info("Student {} submitting answers for test {}", studentId, request.getTestId());
        
        return submissionService.submitAnswers(request, studentId)
                .map(submission -> ResponseEntity
                        .status(HttpStatus.CREATED)
                        .body(ApiResponse.success("Answers submitted successfully", submission)));
    }
    
    // ==================== RESULTS ====================
    
    /**
     * Get result for a test (only after published)
     */
    @GetMapping("/tests/{id}/result")
    public Mono<ResponseEntity<ApiResponse<ResultResponse>>> getResult(
            @PathVariable Long id,
            Authentication auth) {
        
        Long studentId = getStudentId(auth);
        
        return studentService.getResult(id, studentId)
                .map(result -> ResponseEntity.ok(ApiResponse.success(result)));
    }
}