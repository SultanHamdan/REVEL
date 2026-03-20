// File: src/main/java/com/portal/service/TestService.java
package com.portal.service;

import com.portal.dto.request.AddQuestionRequest;
import com.portal.dto.request.AssignTestRequest;
import com.portal.dto.request.CreateTestRequest;
import com.portal.dto.response.QuestionResponse;
import com.portal.dto.response.TestResponse;
import com.portal.entity.Question;
import com.portal.entity.Test;
import com.portal.exception.BadRequestException;
import com.portal.exception.ForbiddenException;
import com.portal.exception.ResourceNotFoundException;
import com.portal.repository.QuestionBankRepository;
import com.portal.repository.QuestionRepository;
import com.portal.repository.TestRepository;
import com.portal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Test Service
 * 
 * Handles all test-related operations for instructors.
 * 
 * Business Rules Enforced:
 * - Test expiry cannot exceed 24 hours
 * - Test must have exactly 5 questions before assignment
 * - Only the creating instructor can manage their test
 * - Test can only be assigned to one student
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class TestService {
    
    private final TestRepository testRepository;
    private final QuestionRepository questionRepository;
    private final QuestionBankRepository questionBankRepository;
    private final UserRepository userRepository;
    
    @Value("${app.max-test-expiry-hours:24}")
    private int maxExpiryHours;
    
    @Value("${app.questions-per-test:5}")
    private int questionsPerTest;
    
    /**
     * Create a new test
     * 
     * @param request Test creation details
     * @param instructorId ID of the instructor creating the test
     * @return Mono<TestResponse> created test
     */
    @Transactional
    public Mono<TestResponse> createTest(CreateTestRequest request, Long instructorId) {
        log.info("Creating test '{}' by instructor {}", request.getTitle(), instructorId);
        
        // Validate expiry hours
        if (request.getExpiryHours() > maxExpiryHours) {
            return Mono.error(new BadRequestException(
                    "Expiry time cannot exceed " + maxExpiryHours + " hours"));
        }
        
        LocalDateTime expiryTime = LocalDateTime.now().plusHours(request.getExpiryHours());
        
        Test test = Test.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .instructorId(instructorId)
                .expiryTime(expiryTime)
                .status(Test.TestStatus.CREATED)
                .createdAt(LocalDateTime.now())
                .updatedAt(LocalDateTime.now())
                .build();
        
        return testRepository.save(test)
                .flatMap(this::enrichTestResponse);
    }
    
    /**
     * Add a question to a test
     * 
     * Supports two modes:
     * 1. Custom question: Provide questionText
     * 2. Bank question: Provide bankQuestionId
     */
    @Transactional
    public Mono<QuestionResponse> addQuestion(AddQuestionRequest request, Long instructorId) {
        log.info("Adding question {} to test {}", request.getQuestionOrder(), request.getTestId());
        
        return testRepository.findById(request.getTestId())
                .switchIfEmpty(Mono.error(new ResourceNotFoundException("Test", request.getTestId())))
                // Verify instructor owns this test
                .filter(test -> test.getInstructorId().equals(instructorId))
                .switchIfEmpty(Mono.error(new ForbiddenException("You don't have access to this test")))
                // Verify test is in CREATED status
                .filter(test -> test.getStatus() == Test.TestStatus.CREATED)
                .switchIfEmpty(Mono.error(new BadRequestException("Cannot add questions to an assigned test")))
                // Check question order doesn't exist
                .flatMap(test -> questionRepository.existsByTestIdAndQuestionOrder(
                        request.getTestId(), request.getQuestionOrder())
                        .flatMap(exists -> {
                            if (exists) {
                                return Mono.error(new BadRequestException(
                                        "Question order " + request.getQuestionOrder() + " already exists"));
                            }
                            return createQuestion(request);
                        }));
    }
    
    /**
     * Create question from request
     */
    private Mono<QuestionResponse> createQuestion(AddQuestionRequest request) {
        // If from question bank
        if (request.getBankQuestionId() != null) {
            return questionBankRepository.findById(request.getBankQuestionId())
                    .switchIfEmpty(Mono.error(
                            new ResourceNotFoundException("QuestionBank", request.getBankQuestionId())))
                    .flatMap(bankQuestion -> {
                        Question question = Question.builder()
                                .testId(request.getTestId())
                                .questionText(bankQuestion.getQuestionText())
                                .questionOrder(request.getQuestionOrder())
                                .isFromBank(true)
                                .bankQuestionId(bankQuestion.getId())
                                .createdAt(LocalDateTime.now())
                                .build();
                        return questionRepository.save(question);
                    })
                    .map(QuestionResponse::from);
        }
        
        // Custom question
        if (request.getQuestionText() == null || request.getQuestionText().isBlank()) {
            return Mono.error(new BadRequestException(
                    "Either questionText or bankQuestionId must be provided"));
        }
        
        Question question = Question.builder()
                .testId(request.getTestId())
                .questionText(request.getQuestionText())
                .questionOrder(request.getQuestionOrder())
                .isFromBank(false)
                .createdAt(LocalDateTime.now())
                .build();
        
        return questionRepository.save(question)
                .map(QuestionResponse::from);
    }
    
    /**
     * Assign test to a student
     * 
     * Prerequisites:
     * - Test must have exactly 5 questions
     * - Student must exist and be a student
     * - Test must be in CREATED status
     */
    @Transactional
    public Mono<TestResponse> assignTest(Long testId, AssignTestRequest request, Long instructorId) {
        log.info("Assigning test {} to student {}", testId, request.getStudentId());
        
        return testRepository.findById(testId)
                .switchIfEmpty(Mono.error(new ResourceNotFoundException("Test", testId)))
                // Verify instructor owns this test
                .filter(test -> test.getInstructorId().equals(instructorId))
                .switchIfEmpty(Mono.error(new ForbiddenException("You don't have access to this test")))
                // Verify test is in CREATED status
                .filter(test -> test.getStatus() == Test.TestStatus.CREATED)
                .switchIfEmpty(Mono.error(new BadRequestException("Test is already assigned")))
                // Verify test has exactly 5 questions
                .flatMap(test -> questionRepository.countByTestId(testId)
                        .flatMap(count -> {
                            if (count != questionsPerTest) {
                                return Mono.error(new BadRequestException(
                                        "Test must have exactly " + questionsPerTest + " questions. Current: " + count));
                            }
                            return Mono.just(test);
                        }))
                // Verify student exists and is a student
                .flatMap(test -> userRepository.findById(request.getStudentId())
                        .switchIfEmpty(Mono.error(new ResourceNotFoundException("User", request.getStudentId())))
                        .filter(user -> user.getRole() == com.portal.entity.User.Role.STUDENT)
                        .switchIfEmpty(Mono.error(new BadRequestException("User is not a student")))
                        .thenReturn(test))
                // Assign test
                .flatMap(test -> {
                    test.setStudentId(request.getStudentId());
                    test.setStatus(Test.TestStatus.ASSIGNED);
                    test.setUpdatedAt(LocalDateTime.now());
                    return testRepository.save(test);
                })
                .flatMap(this::enrichTestResponse);
    }
    
    /**
     * Get all tests created by an instructor
     */
    public Flux<TestResponse> getInstructorTests(Long instructorId) {
        return testRepository.findByInstructorId(instructorId)
                .flatMap(this::enrichTestResponse);
    }
    
    /**
     * Get test by ID (for instructor)
     */
    public Mono<TestResponse> getTestById(Long testId, Long instructorId) {
        return testRepository.findById(testId)
                .switchIfEmpty(Mono.error(new ResourceNotFoundException("Test", testId)))
                .filter(test -> test.getInstructorId().equals(instructorId))
                .switchIfEmpty(Mono.error(new ForbiddenException("You don't have access to this test")))
                .flatMap(this::enrichTestResponse);
    }
    
    /**
     * Get tests pending grading
     */
    public Flux<TestResponse> getSubmittedTests(Long instructorId) {
        return testRepository.findSubmittedTestsForInstructor(instructorId)
                .flatMap(this::enrichTestResponse);
    }
    
    /**
     * Update test status
     */
    @Transactional
    public Mono<Test> updateTestStatus(Long testId, Test.TestStatus newStatus) {
        return testRepository.findById(testId)
                .switchIfEmpty(Mono.error(new ResourceNotFoundException("Test", testId)))
                .flatMap(test -> {
                    test.setStatus(newStatus);
                    test.setUpdatedAt(LocalDateTime.now());
                    return testRepository.save(test);
                });
    }
    
    /**
     * Enrich TestResponse with related data
     */
    private Mono<TestResponse> enrichTestResponse(Test test) {
        return Mono.just(TestResponse.from(test))
                .flatMap(response -> {
                    // Get instructor name
                    Mono<String> instructorName = userRepository.findById(test.getInstructorId())
                            .map(user -> user.getFullName())
                            .defaultIfEmpty("Unknown");
                    
                    // Get student name (if assigned)
                    Mono<String> studentName = test.getStudentId() != null
                            ? userRepository.findById(test.getStudentId())
                            .map(user -> user.getFullName())
                            .defaultIfEmpty("Unknown")
                            : Mono.just("");
                    
                    // Get questions
                    Mono<List<QuestionResponse>> questions = questionRepository
                            .findByTestIdOrderByQuestionOrder(test.getId())
                            .map(QuestionResponse::from)
                            .collectList();
                    
                    return Mono.zip(instructorName, studentName, questions)
                            .map(tuple -> {
                                response.setInstructorName(tuple.getT1());
                                response.setStudentName(tuple.getT2());
                                response.setQuestions(tuple.getT3());
                                return response;
                            });
                });
    }
}