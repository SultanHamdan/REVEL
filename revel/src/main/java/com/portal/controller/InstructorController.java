// File: src/main/java/com/portal/controller/InstructorController.java
package com.portal.controller;

import com.portal.dto.request.AddQuestionRequest;
import com.portal.dto.request.AssignTestRequest;
import com.portal.dto.request.CreateTestRequest;
import com.portal.dto.request.GradeAnswerRequest;
import com.portal.dto.response.*;
import com.portal.service.SubmissionService;
import com.portal.service.TestService;
import com.portal.service.UserService;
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
 * All endpoints require INSTRUCTOR role.
 * 
 * Endpoints:
 * - GET /api/instructor/students - Get all students --during startup
 * --------------------------------------------------------
 * - POST /api/instructor/tests - Create a test
 * - GET /api/instructor/tests - Get all tests
 * - GET /api/instructor/tests/{id} - Get test by ID
 * - POST /api/instructor/tests/questions - Add question to test
 * - POST /api/instructor/tests/{id}/assign - Assign test to student
 * ---------------------------------------------------------
 * - GET /api/instructor/submissions/pending - Get pending submissions
 * - GET /api/instructor/submissions/{id} - Get submission details
 * - POST /api/instructor/submissions/grade - Grade a submission
 * - POST /api/instructor/submissions/{id}/publish - Publish result
 */
@Slf4j
@RestController
@RequestMapping("/api/instructor")
@RequiredArgsConstructor
public class InstructorController {
    
    private final TestService testService;
    private final SubmissionService submissionService;
    private final UserService userService;
    
    /**
     * Extract instructor ID from authentication
     */
    private Long getInstructorId(Authentication auth) {
        return (Long) auth.getCredentials();
    }
    
    // ==================== STUDENT MANAGEMENT ====================
    
    /**
     * Get all students
     * Used for assigning tests
     */
    @GetMapping("/students")
    public Mono<ResponseEntity<ApiResponse<List<UserResponse>>>> getAllStudents() {
        return userService.getAllStudents()
                .collectList()
                .map(students -> ResponseEntity.ok(ApiResponse.success(students)));
    }
    
    // ==================== TEST MANAGEMENT ====================
    
    /**
     * Create a new test
     */
    @PostMapping("/tests")
    public Mono<ResponseEntity<ApiResponse<TestResponse>>> createTest(
            @Valid @RequestBody CreateTestRequest request,
            Authentication auth) {
        
        Long instructorId = getInstructorId(auth);
        log.info("Instructor {} creating test: {}", instructorId, request.getTitle());
        
        return testService.createTest(request, instructorId)
                .map(test -> ResponseEntity
                        .status(HttpStatus.CREATED)
                        .body(ApiResponse.success("Test created successfully", test)));
    }
    
    /**
     * Get all tests created by instructor
     */
    @GetMapping("/tests")
    public Mono<ResponseEntity<ApiResponse<List<TestResponse>>>> getTests(Authentication auth) {
        Long instructorId = getInstructorId(auth);
        
        return testService.getInstructorTests(instructorId)
                .collectList()
                .map(tests -> ResponseEntity.ok(ApiResponse.success(tests)));
    }
    
    /**
     * Get test by ID
     */
    @GetMapping("/tests/{id}")
    public Mono<ResponseEntity<ApiResponse<TestResponse>>> getTestById(
            @PathVariable Long id,
            Authentication auth) {
        
        Long instructorId = getInstructorId(auth);
        
        return testService.getTestById(id, instructorId)
                .map(test -> ResponseEntity.ok(ApiResponse.success(test)));
    }
    
    /**
     * Add question to a test
     */
    @PostMapping("/tests/questions")
    public Mono<ResponseEntity<ApiResponse<QuestionResponse>>> addQuestion(
            @Valid @RequestBody AddQuestionRequest request,
            Authentication auth) {
        
        Long instructorId = getInstructorId(auth);
        log.info("Instructor {} adding question to test {}", instructorId, request.getTestId());
        
        return testService.addQuestion(request, instructorId)
                .map(question -> ResponseEntity
                        .status(HttpStatus.CREATED)
                        .body(ApiResponse.success("Question added successfully", question)));
    }
    
    /**
     * Assign test to a student
     */
    @PostMapping("/tests/{id}/assign")
    public Mono<ResponseEntity<ApiResponse<TestResponse>>> assignTest(
            @PathVariable Long id,
            @Valid @RequestBody AssignTestRequest request,
            Authentication auth) {
        
        Long instructorId = getInstructorId(auth);
        log.info("Instructor {} assigning test {} to student {}", 
                instructorId, id, request.getStudentId());
        
        return testService.assignTest(id, request, instructorId)
                .map(test -> ResponseEntity.ok(
                        ApiResponse.success("Test assigned successfully", test)));
    }
    
    // ==================== SUBMISSION MANAGEMENT ====================
    
    /**
     * Get all submissions pending grading
     */
    @GetMapping("/submissions/pending")
    public Mono<ResponseEntity<ApiResponse<List<TestResponse>>>> getPendingSubmissions(
            Authentication auth) {
        
        Long instructorId = getInstructorId(auth);
        
        return testService.getSubmittedTests(instructorId)
                .collectList()
                .map(tests -> ResponseEntity.ok(ApiResponse.success(tests)));
    }
    
    /**
     * Get submission by ID
     */
    @GetMapping("/submissions/{id}")
    public Mono<ResponseEntity<ApiResponse<SubmissionResponse>>> getSubmission(
            @PathVariable Long id,
            Authentication auth) {
        
        Long instructorId = getInstructorId(auth);
        
        return submissionService.getSubmissionById(id, instructorId)
                .map(submission -> ResponseEntity.ok(ApiResponse.success(submission)));
    }
    
    /**
     * Get submission by test ID
     */
    @GetMapping("/tests/{testId}/submission")
    public Mono<ResponseEntity<ApiResponse<SubmissionResponse>>> getSubmissionByTestId(
            @PathVariable Long testId,
            Authentication auth) {
        
        Long instructorId = getInstructorId(auth);
        
        return submissionService.getSubmissionForInstructor(testId, instructorId)
                .map(submission -> ResponseEntity.ok(ApiResponse.success(submission)));
    }
    
    /**
     * Grade a submission
     */
    @PostMapping("/submissions/grade")
    public Mono<ResponseEntity<ApiResponse<SubmissionResponse>>> gradeSubmission(
            @Valid @RequestBody GradeAnswerRequest request,
            Authentication auth) {
        
        Long instructorId = getInstructorId(auth);
        log.info("Instructor {} grading submission {}", instructorId, request.getSubmissionId());
        
        return submissionService.gradeSubmission(request, instructorId)
                .map(submission -> ResponseEntity.ok(
                        ApiResponse.success("Submission graded successfully", submission)));
    }
    
    /**
     * Publish result to student
     */
    @PostMapping("/submissions/{id}/publish")
    public Mono<ResponseEntity<ApiResponse<SubmissionResponse>>> publishResult(
            @PathVariable Long id,
            Authentication auth) {
        
        Long instructorId = getInstructorId(auth);
        log.info("Instructor {} publishing result for submission {}", instructorId, id);
        
        return submissionService.publishResult(id, instructorId)
                .map(submission -> ResponseEntity.ok(
                        ApiResponse.success("Result published successfully", submission)));
    }
}