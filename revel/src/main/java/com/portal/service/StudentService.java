// File: src/main/java/com/portal/service/StudentService.java
package com.portal.service;

import com.portal.dto.response.QuestionResponse;
import com.portal.dto.response.ResultResponse;
import com.portal.dto.response.TestResponse;
import com.portal.entity.Test;
import com.portal.exception.BadRequestException;
import com.portal.exception.ForbiddenException;
import com.portal.exception.ResourceNotFoundException;
import com.portal.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Student Service
 * 
 * Handles all student-specific operations.
 * 
 * Business Rules:
 * - Student can only see tests assigned to them
 * - Student cannot access expired tests
 * - Student can only submit once
 * - Student can only see results after publishing
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class StudentService {
    
    private final TestRepository testRepository;
    private final QuestionRepository questionRepository;
    private final SubmissionRepository submissionRepository;
    private final AnswerRepository answerRepository;
    private final UserRepository userRepository;
    
    /**
     * Get all tests assigned to a student
     */
    public Flux<TestResponse> getAssignedTests(Long studentId) {
        return testRepository.findByStudentId(studentId)
                .flatMap(this::enrichTestResponse);
    }
    
    /**
     * Get active (non-expired, submittable) test for student
     */
    public Mono<TestResponse> getActiveTest(Long studentId) {
        return testRepository.findActiveTestForStudent(studentId)
                .switchIfEmpty(Mono.error(new ResourceNotFoundException("No active test found")))
                .flatMap(this::enrichTestResponseWithQuestions);
    }
    
    /**
     * Get test by ID for student
     * Only returns if test is assigned to this student and not expired
     */
    public Mono<TestResponse> getTestById(Long testId, Long studentId) {
        return testRepository.findById(testId)
                .switchIfEmpty(Mono.error(new ResourceNotFoundException("Test", testId)))
                .filter(test -> test.getStudentId() != null && test.getStudentId().equals(studentId))
                .switchIfEmpty(Mono.error(new ForbiddenException("This test is not assigned to you")))
                .flatMap(test -> {
                    // Check if test is expired and still in ASSIGNED status
                    if (test.isExpired() && test.getStatus() == Test.TestStatus.ASSIGNED) {
                        return Mono.error(new BadRequestException("This test has expired"));
                    }
                    return Mono.just(test);
                })
                .flatMap(this::enrichTestResponseWithQuestions);
    }
    
    /**
     * Get result for a published test
     */
    public Mono<ResultResponse> getResult(Long testId, Long studentId) {
        return testRepository.findById(testId)
                .switchIfEmpty(Mono.error(new ResourceNotFoundException("Test", testId)))
                .filter(test -> test.getStudentId() != null && test.getStudentId().equals(studentId))
                .switchIfEmpty(Mono.error(new ForbiddenException("This test is not assigned to you")))
                .filter(test -> test.getStatus() == Test.TestStatus.PUBLISHED)
                .switchIfEmpty(Mono.error(new BadRequestException("Result has not been published yet")))
                .flatMap(test -> buildResultResponse(test, studentId));
    }
    
    /**
     * Build comprehensive result response
     */
    private Mono<ResultResponse> buildResultResponse(Test test, Long studentId) {
        return submissionRepository.findByTestId(test.getId())
                .flatMap(submission -> {
                    // Get instructor name
                    Mono<String> instructorName = userRepository.findById(test.getInstructorId())
                            .map(user -> user.getFullName())
                            .defaultIfEmpty("Unknown");
                    
                    // Get student name
                    Mono<String> studentName = userRepository.findById(studentId)
                            .map(user -> user.getFullName())
                            .defaultIfEmpty("Unknown");
                    
                    // Get graded answers
                    Mono<List<ResultResponse.GradedAnswerResponse>> gradedAnswers = 
                            answerRepository.findBySubmissionId(submission.getId())
                                    .flatMap(answer -> questionRepository.findById(answer.getQuestionId())
                                            .map(question -> ResultResponse.GradedAnswerResponse.builder()
                                                    .questionOrder(question.getQuestionOrder())
                                                    .questionText(question.getQuestionText())
                                                    .answerText(answer.getAnswerText())
                                                    .score(answer.getScore())
                                                    .feedback(answer.getFeedback())
                                                    .build()))
                                    .collectSortedList((a1, a2) -> 
                                            a1.getQuestionOrder().compareTo(a2.getQuestionOrder()));
                    
                    return Mono.zip(instructorName, studentName, gradedAnswers)
                            .map(tuple -> {
                                int maxScore = 25; // 5 questions * 5 max score each
                                double percentage = (submission.getTotalScore() * 100.0) / maxScore;
                                
                                return ResultResponse.builder()
                                        .testId(test.getId())
                                        .testTitle(test.getTitle())
                                        .studentName(tuple.getT2())
                                        .instructorName(tuple.getT1())
                                        .totalScore(submission.getTotalScore())
                                        .maxPossibleScore(maxScore)
                                        .percentage(Math.round(percentage * 100.0) / 100.0)
                                        .submittedAt(submission.getSubmittedAt())
                                        .gradedAt(submission.getGradedAt())
                                        .answers(tuple.getT3())
                                        .build();
                            });
                });
    }
    
    /**
     * Enrich TestResponse with basic data
     */
    private Mono<TestResponse> enrichTestResponse(Test test) {
        return Mono.just(TestResponse.from(test))
                .flatMap(response -> userRepository.findById(test.getInstructorId())
                        .map(instructor -> {
                            response.setInstructorName(instructor.getFullName());
                            return response;
                        })
                        .defaultIfEmpty(response));
    }
    
    /**
     * Enrich TestResponse with questions
     */
    private Mono<TestResponse> enrichTestResponseWithQuestions(Test test) {
        return enrichTestResponse(test)
                .flatMap(response -> questionRepository.findByTestIdOrderByQuestionOrder(test.getId())
                        .map(QuestionResponse::from)
                        .collectList()
                        .map(questions -> {
                            response.setQuestions(questions);
                            return response;
                        }));
    }
}