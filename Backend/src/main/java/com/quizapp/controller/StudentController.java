package com.quizapp.controller;

import com.quizapp.dto.*;
import com.quizapp.service.QuestionService;
import com.quizapp.service.QuizService;
import com.quizapp.service.ResultService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student")
@PreAuthorize("hasRole('STUDENT')")
@RequiredArgsConstructor
//@CrossOrigin(origins = "*")
public class StudentController {
    
    private final QuizService quizService;
    private final QuestionService questionService;
    private final ResultService resultService;
    
    // ======================== QUIZ BROWSING ======================
    
    // Get all active quizzes
    @GetMapping("/quizzes") 
    public ResponseEntity<?> getAllActiveQuizzes() {
        try {
            List<QuizResponse> quizzes = quizService.getAllActiveQuizzes();
            return ResponseEntity.ok(quizzes);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    // Get quiz details by ID
    @GetMapping("/quiz/{id}")
    public ResponseEntity<?> getQuizById(@PathVariable Long id) {
        try {
            QuizResponse quiz = quizService.getQuizById(id);
            
            // Check if quiz is active
            if (!quiz.getActive()) {
                return ResponseEntity
                        .status(HttpStatus.FORBIDDEN)
                        .body(new ApiResponse(false, "This quiz is not active"));
            }
            
            return ResponseEntity.ok(quiz);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    // --------------------------------- QUIZ ATTEMPT ----------------------------------------
    
    // Get questions for a quiz (without correct answers)
    @GetMapping("/quiz/{id}/questions")
    public ResponseEntity<?> getQuizQuestions(
            @PathVariable Long id,
            Authentication authentication
    ) {
        try {
            String username = authentication.getName();
            
            // Check if already attempted
            if (resultService.hasAttemptedQuiz(username, id)) {
                return ResponseEntity
                        .status(HttpStatus.FORBIDDEN)
                        .body(new ApiResponse(false, "You have already attempted this quiz"));
            }
            
            List<QuestionResponse> questions = questionService.getQuestionsForStudent(id);
            
            if (questions.isEmpty()) {
                return ResponseEntity
                        .status(HttpStatus.BAD_REQUEST)
                        .body(new ApiResponse(false, "This quiz has no questions"));
            }
            
            return ResponseEntity.ok(questions);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    // Submit quiz answers
    @PostMapping("/quiz/submit")
    public ResponseEntity<?> submitQuiz(
            @Valid @RequestBody SubmitQuizRequest request,
            Authentication authentication
    ) {
        try {
            String username = authentication.getName();
            ResultResponse result = resultService.submitQuiz(request, username);
            return ResponseEntity.ok(new ApiResponse(true, "Quiz submitted successfully", result));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    // ---------------------------------------RESULTS -----------------------------
    
    // Get all my results
    @GetMapping("/results")
    public ResponseEntity<?> getMyResults(Authentication authentication) {
        try {
            String username = authentication.getName();
            List<ResultResponse> results = resultService.getResultsByStudent(username);
            return ResponseEntity.ok(results);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    // Get specific result by ID
    @GetMapping("/result/{id}")
    public ResponseEntity<?> getResultById(@PathVariable Long id) {
        try {
            ResultResponse result = resultService.getResultById(id);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
}