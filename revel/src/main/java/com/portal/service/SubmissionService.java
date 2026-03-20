// File: src/main/java/com/portal/service/SubmissionService.java
package com.portal.service;

import com.portal.dto.request.GradeAnswerRequest;
import com.portal.dto.request.SubmitAnswerRequest;
import com.portal.dto.response.AnswerResponse;
import com.portal.dto.response.QuestionResponse;
import com.portal.dto.response.ResultResponse;
import com.portal.dto.response.SubmissionResponse;
import com.portal.entity.Answer;
import com.portal.entity.Submission;
import com.portal.entity.Test;
import com.portal.exception.BadRequestException;
import com.portal.exception.ForbiddenException;
import com.portal.exception.ResourceNotFoundException;
import com.portal.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * Submission Service
 * 
 * Handles student submissions and instructor grading.
 * 
 * Business Rules:
 * - Student can submit only once
 * - Cannot submit after test expiry
 * - All answers must be provided (5 answers)
 * - Each answer is graded 1-5
 * - Total score = sum of all answer scores
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class SubmissionService {
    
    private final SubmissionRepository submissionRepository;
    private final AnswerRepository answerRepository;
    private final TestRepository testRepository;
    private final QuestionRepository questionRepository;
    private final UserRepository userRepository;
    private final TestService testService;
    
    /**
     * Submit answers for a test (Student)
     */
    @Transactional
    public Mono<SubmissionResponse> submitAnswers(SubmitAnswerRequest request, Long studentId) {
        log.info("Student {} submitting answers for test {}", studentId, request.getTestId());
        
        return testRepository.findById(request.getTestId())
                .switchIfEmpty(Mono.error(new ResourceNotFoundException("Test", request.getTestId())))
                // Verify test is assigned to this student
                .filter(test -> test.getStudentId() != null && test.getStudentId().equals(studentId))
                .switchIfEmpty(Mono.error(new ForbiddenException("This test is not assigned to you")))
                // Verify test is in ASSIGNED status
                .filter(test -> test.getStatus() == Test.TestStatus.ASSIGNED)
                .switchIfEmpty(Mono.error(new BadRequestException("Test has already been submitted")))
                // Verify test is not expired
                .filter(test -> !test.isExpired())
                .switchIfEmpty(Mono.error(new BadRequestException("Test has expired")))
                // Verify no existing submission
                .flatMap(test -> submissionRepository.existsByTestId(test.getId())
                        .flatMap(exists -> {
                            if (exists) {
                                return Mono.error(new BadRequestException("You have already submitted this test"));
                            }
                            return Mono.just(test);
                        }))
                // Validate answers
                .flatMap(test -> validateAndSaveSubmission(test, request, studentId));
    }
    
    /**
     * Validate answers and save submission
     */
    private Mono<SubmissionResponse> validateAndSaveSubmission(
            Test test, SubmitAnswerRequest request, Long studentId) {
        
        // Get all question IDs for this test
        return questionRepository.findByTestIdOrderByQuestionOrder(test.getId())
                .collectList()
                .flatMap(questions -> {
                    // Verify all questions are answered
                    if (request.getAnswers().size() != questions.size()) {
                        return Mono.error(new BadRequestException(
                                "All " + questions.size() + " questions must be answered"));
                    }
                    
                    // Create question ID set for validation
                    var questionIds = questions.stream()
                            .map(q -> q.getId())
                            .collect(Collectors.toSet());
                    
                    // Verify all answer question IDs are valid
                    for (var answer : request.getAnswers()) {
                        if (!questionIds.contains(answer.getQuestionId())) {
                            return Mono.error(new BadRequestException(
                                    "Invalid question ID: " + answer.getQuestionId()));
                        }
                    }
                    
                    // Create submission
                    Submission submission = Submission.builder()
                            .testId(test.getId())
                            .studentId(studentId)
                            .submittedAt(LocalDateTime.now())
                            .isGraded(false)
                            .build();
                    
                    return submissionRepository.save(submission)
                            .flatMap(savedSubmission -> {
                                // Save all answers
                                List<Answer> answers = request.getAnswers().stream()
                                        .map(a -> Answer.builder()
                                                .submissionId(savedSubmission.getId())
                                                .questionId(a.getQuestionId())
                                                .answerText(a.getAnswerText())
                                                .createdAt(LocalDateTime.now())
                                                .build())
                                        .collect(Collectors.toList());
                                
                                return Flux.fromIterable(answers)
                                        .flatMap(answerRepository::save)
                                        .then(testService.updateTestStatus(test.getId(), Test.TestStatus.SUBMITTED))
                                        .then(enrichSubmissionResponse(savedSubmission));
                            });
                });
    }
    
    /**
     * Grade a submission (Instructor)
     */
    @Transactional
    public Mono<SubmissionResponse> gradeSubmission(GradeAnswerRequest request, Long instructorId) {
        log.info("Instructor {} grading submission {}", instructorId, request.getSubmissionId());
        
        return submissionRepository.findById(request.getSubmissionId())
                .switchIfEmpty(Mono.error(new ResourceNotFoundException("Submission", request.getSubmissionId())))
                // Get test and verify instructor owns it
                .flatMap(submission -> testRepository.findById(submission.getTestId())
                        .filter(test -> test.getInstructorId().equals(instructorId))
                        .switchIfEmpty(Mono.error(new ForbiddenException("You don't have access to grade this submission")))
                        .thenReturn(submission))
                // Verify submission is not already graded
                .filter(submission -> !submission.getIsGraded())
                .switchIfEmpty(Mono.error(new BadRequestException("Submission has already been graded")))
                // Validate and apply grades
                .flatMap(submission -> validateAndApplyGrades(submission, request, instructorId));
    }
    
    /**
     * Validate grades and apply them
     */
    private Mono<SubmissionResponse> validateAndApplyGrades(
            Submission submission, GradeAnswerRequest request, Long instructorId) {
        
        // Get all answers for this submission
        return answerRepository.findBySubmissionId(submission.getId())
                .collectList()
                .flatMap(answers -> {
                    // Verify all answers are graded
                    if (request.getGrades().size() != answers.size()) {
                        return Mono.error(new BadRequestException(
                                "All " + answers.size() + " answers must be graded"));
                    }
                    
                    // Create answer ID map for validation
                    Map<Long, Answer> answerMap = answers.stream()
                            .collect(Collectors.toMap(Answer::getId, a -> a));
                    
                    // Verify all grade answer IDs are valid and apply grades
                    for (var grade : request.getGrades()) {
                        Answer answer = answerMap.get(grade.getAnswerId());
                        if (answer == null) {
                            return Mono.error(new BadRequestException(
                                    "Invalid answer ID: " + grade.getAnswerId()));
                        }
                        // Validate score range
                        if (grade.getScore() < 1 || grade.getScore() > 5) {
                            return Mono.error(new BadRequestException(
                                    "Score must be between 1 and 5"));
                        }
                        answer.setScore(grade.getScore());
                        answer.setFeedback(grade.getFeedback());
                        answer.setUpdatedAt(LocalDateTime.now());
                    }
                    
                    // Calculate total score
                    int totalScore = request.getGrades().stream()
                            .mapToInt(GradeAnswerRequest.GradeItem::getScore)
                            .sum();
                    
                    // Update all answers
                    return Flux.fromIterable(answers)
                            .flatMap(answerRepository::save)
                            .then(Mono.defer(() -> {
                                // Update submission
                                submission.setTotalScore(totalScore);
                                submission.setIsGraded(true);
                                submission.setGradedAt(LocalDateTime.now());
                                submission.setGradedBy(instructorId);
                                return submissionRepository.save(submission);
                            }))
                            .flatMap(savedSubmission -> 
                                    testService.updateTestStatus(submission.getTestId(), Test.TestStatus.GRADED)
                                            .thenReturn(savedSubmission))
                            .flatMap(this::enrichSubmissionResponse);
                });
    }
    
    /**
     * Publish result to student (Instructor)
     */
    @Transactional
    public Mono<SubmissionResponse> publishResult(Long submissionId, Long instructorId) {
        log.info("Instructor {} publishing result for submission {}", instructorId, submissionId);
        
        return submissionRepository.findById(submissionId)
                .switchIfEmpty(Mono.error(new ResourceNotFoundException("Submission", submissionId)))
                // Get test and verify instructor owns it
                .flatMap(submission -> testRepository.findById(submission.getTestId())
                        .filter(test -> test.getInstructorId().equals(instructorId))
                        .switchIfEmpty(Mono.error(new ForbiddenException("You don't have access to this submission")))
                        .filter(test -> test.getStatus() == Test.TestStatus.GRADED)
                        .switchIfEmpty(Mono.error(new BadRequestException("Submission must be graded before publishing")))
                        .flatMap(test -> {
                            test.setStatus(Test.TestStatus.PUBLISHED);
                            test.setUpdatedAt(LocalDateTime.now());
                            return testRepository.save(test);
                        })
                        .thenReturn(submission))
                .flatMap(this::enrichSubmissionResponse);
    }
    
    /**
     * Get submission for instructor view
     */
    public Mono<SubmissionResponse> getSubmissionForInstructor(Long testId, Long instructorId) {
        return testRepository.findById(testId)
                .switchIfEmpty(Mono.error(new ResourceNotFoundException("Test", testId)))
                .filter(test -> test.getInstructorId().equals(instructorId))
                .switchIfEmpty(Mono.error(new ForbiddenException("You don't have access to this test")))
                .flatMap(test -> submissionRepository.findByTestId(testId))
                .switchIfEmpty(Mono.error(new ResourceNotFoundException("No submission found for this test")))
                .flatMap(this::enrichSubmissionResponse);
    }
    
    /**
     * Get submission by ID for instructor
     */
    public Mono<SubmissionResponse> getSubmissionById(Long submissionId, Long instructorId) {
        return submissionRepository.findById(submissionId)
                .switchIfEmpty(Mono.error(new ResourceNotFoundException("Submission", submissionId)))
                .flatMap(submission -> testRepository.findById(submission.getTestId())
                        .filter(test -> test.getInstructorId().equals(instructorId))
                        .switchIfEmpty(Mono.error(new ForbiddenException("You don't have access to this submission")))
                        .thenReturn(submission))
                .flatMap(this::enrichSubmissionResponse);
    }
    
    /**
     * Enrich SubmissionResponse with related data
     */
    private Mono<SubmissionResponse> enrichSubmissionResponse(Submission submission) {
        return Mono.just(SubmissionResponse.from(submission))
                .flatMap(response -> {
                    // Get test title
                    Mono<String> testTitle = testRepository.findById(submission.getTestId())
                            .map(Test::getTitle)
                            .defaultIfEmpty("Unknown");
                    
                    // Get student name
                    Mono<String> studentName = userRepository.findById(submission.getStudentId())
                            .map(user -> user.getFullName())
                            .defaultIfEmpty("Unknown");
                    
                    // Get answers with questions
                    Mono<List<AnswerResponse>> answers = answerRepository.findBySubmissionId(submission.getId())
                            .flatMap(answer -> questionRepository.findById(answer.getQuestionId())
                                    .map(question -> {
                                        AnswerResponse ar = AnswerResponse.from(answer);
                                        ar.setQuestionText(question.getQuestionText());
                                        ar.setQuestionOrder(question.getQuestionOrder());
                                        return ar;
                                    }))
                            .collectSortedList((a1, a2) -> 
                                    a1.getQuestionOrder().compareTo(a2.getQuestionOrder()));
                    
                    return Mono.zip(testTitle, studentName, answers)
                            .map(tuple -> {
                                response.setTestTitle(tuple.getT1());
                                response.setStudentName(tuple.getT2());
                                response.setAnswers(tuple.getT3());
                                return response;
                            });
                });
    }
}