// File: src/main/java/com/portal/config/DataInitializer.java
package com.portal.config;

import com.portal.entity.QuestionBank;
import com.portal.entity.User;
import com.portal.repository.QuestionBankRepository;
import com.portal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

/**
 * Initializes seed data on application startup.
 * Only inserts data if tables are empty.
 * Uses proper BCrypt password encoding.
 */
@Slf4j
@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;
    private final QuestionBankRepository questionBankRepository;

    @Bean
    public CommandLineRunner initData() {
        return args -> {
            initUsers().then(initQuestionBank()).subscribe(
                result -> log.info("Data initialization complete"),
                error -> log.error("Data initialization failed: {}", error.getMessage())
            );
        };
    }

    /**
     * Initialize seed users if none exist
     */
    private Mono<Void> initUsers() {
        return userRepository.count()
            .flatMap(count -> {
                if (count > 0) {
                    log.info("Found {} existing users. Skipping user seed.", count);
                    return Mono.empty();
                }

                log.info("Inserting seed users...");
                String encodedPassword = passwordEncoder.encode("password123");

                List<User> users = Arrays.asList(
                    User.builder()
                        .email("instructor1@test.com")
                        .password(encodedPassword)
                        .fullName("John Smith")
                        .role(User.Role.INSTRUCTOR)
                        .createdAt(LocalDateTime.now())
                        .updatedAt(LocalDateTime.now())
                        .build(),
                    User.builder()
                        .email("instructor2@test.com")
                        .password(encodedPassword)
                        .fullName("Jane Doe")
                        .role(User.Role.INSTRUCTOR)
                        .createdAt(LocalDateTime.now())
                        .updatedAt(LocalDateTime.now())
                        .build(),
                    User.builder()
                        .email("student1@test.com")
                        .password(encodedPassword)
                        .fullName("Alice Johnson")
                        .role(User.Role.STUDENT)
                        .createdAt(LocalDateTime.now())
                        .updatedAt(LocalDateTime.now())
                        .build(),
                    User.builder()
                        .email("student2@test.com")
                        .password(encodedPassword)
                        .fullName("Bob Wilson")
                        .role(User.Role.STUDENT)
                        .createdAt(LocalDateTime.now())
                        .updatedAt(LocalDateTime.now())
                        .build(),
                    User.builder()
                        .email("student3@test.com")
                        .password(encodedPassword)
                        .fullName("Charlie Brown")
                        .role(User.Role.STUDENT)
                        .createdAt(LocalDateTime.now())
                        .updatedAt(LocalDateTime.now())
                        .build()
                );

                return Flux.fromIterable(users)
                    .flatMap(userRepository::save)
                    .then()
                    .doOnSuccess(v -> log.info("Seed users inserted successfully!"));
            });
    }

    /**
     * Initialize question bank if empty
     */
    private Mono<Void> initQuestionBank() {
        return questionBankRepository.count()
            .flatMap(count -> {
                if (count > 0) {
                    log.info("Found {} existing questions. Skipping question bank seed.", count);
                    return Mono.empty();
                }

                log.info("Inserting seed questions...");

                List<QuestionBank> questions = Arrays.asList(
                    QuestionBank.builder()
                        .questionText("Write a function to reverse a string without using built-in reverse methods.")
                        .category("Strings")
                        .difficulty(QuestionBank.Difficulty.EASY)
                        .createdAt(LocalDateTime.now())
                        .build(),
                    QuestionBank.builder()
                        .questionText("Implement a function to check if a given string is a palindrome.")
                        .category("Strings")
                        .difficulty(QuestionBank.Difficulty.EASY)
                        .build(),
                    QuestionBank.builder()
                        .questionText("Write a function to find the factorial of a number using recursion.")
                        .category("Recursion")
                        .difficulty(QuestionBank.Difficulty.EASY)
                        .build(),
                    QuestionBank.builder()
                        .questionText("Implement binary search algorithm for a sorted array.")
                        .category("Algorithms")
                        .difficulty(QuestionBank.Difficulty.MEDIUM)
                        .build(),
                    QuestionBank.builder()
                        .questionText("Write a function to find the nth Fibonacci number using dynamic programming.")
                        .category("Dynamic Programming")
                        .difficulty(QuestionBank.Difficulty.MEDIUM)
                        .build(),
                    QuestionBank.builder()
                        .questionText("Implement a function to merge two sorted arrays into one sorted array.")
                        .category("Arrays")
                        .difficulty(QuestionBank.Difficulty.MEDIUM)
                        .build(),
                    QuestionBank.builder()
                        .questionText("Write a function to detect a cycle in a linked list.")
                        .category("Data Structures")
                        .difficulty(QuestionBank.Difficulty.MEDIUM)
                        .build(),
                    QuestionBank.builder()
                        .questionText("Implement a LRU (Least Recently Used) cache.")
                        .category("Data Structures")
                        .difficulty(QuestionBank.Difficulty.HARD)
                        .build(),
                    QuestionBank.builder()
                        .questionText("Write a function to find the longest common subsequence of two strings.")
                        .category("Dynamic Programming")
                        .difficulty(QuestionBank.Difficulty.HARD)
                        .build(),
                    QuestionBank.builder()
                        .questionText("Implement a function to serialize and deserialize a binary tree.")
                        .category("Trees")
                        .difficulty(QuestionBank.Difficulty.HARD)
                        .build(),
                    QuestionBank.builder()
                        .questionText("Write a function to find all permutations of a given string.")
                        .category("Recursion")
                        .difficulty(QuestionBank.Difficulty.MEDIUM)
                        .build(),
                    QuestionBank.builder()
                        .questionText("Implement quicksort algorithm.")
                        .category("Algorithms")
                        .difficulty(QuestionBank.Difficulty.MEDIUM)
                        .build(),
                    QuestionBank.builder()
                        .questionText("Write a function to validate if a binary tree is a valid BST.")
                        .category("Trees")
                        .difficulty(QuestionBank.Difficulty.MEDIUM)
                        .build(),
                    QuestionBank.builder()
                        .questionText("Implement a stack using two queues.")
                        .category("Data Structures")
                        .difficulty(QuestionBank.Difficulty.MEDIUM)
                        .build(),
                    QuestionBank.builder()
                        .questionText("Write a function to find the maximum subarray sum (Kadane's algorithm).")
                        .category("Algorithms")
                        .difficulty(QuestionBank.Difficulty.MEDIUM)
                        .build()
                );

                return Flux.fromIterable(questions)
                    .flatMap(questionBankRepository::save)
                    .then()
                    .doOnSuccess(v -> log.info("Seed questions inserted successfully!"));
            });
    }
}