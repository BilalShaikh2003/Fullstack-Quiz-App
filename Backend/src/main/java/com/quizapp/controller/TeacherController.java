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
@RequestMapping("/api/teacher")
@PreAuthorize("hasRole('TEACHER')")
@RequiredArgsConstructor
//@CrossOrigin(origins = "*")
public class TeacherController {
    
    private final QuizService quizService;
    private final QuestionService questionService;
    private final ResultService resultService;
    
    // _______________________ QUIZ MANAGEMENT ____________________________________
    
    // Create a new quiz
    @PostMapping("/quiz")
    public ResponseEntity<?> createQuiz(
            @Valid @RequestBody QuizRequest request,
            Authentication authentication
    ) {
        try {
            String username = authentication.getName();
            QuizResponse response = quizService.createQuiz(request, username);
            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(new ApiResponse(true, "Quiz created successfully", response));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    // Get all quizzes created by this teacher
    @GetMapping("/quiz")
    public ResponseEntity<?> getMyQuizzes(Authentication authentication) {
        try {
            String username = authentication.getName();
            List<QuizResponse> quizzes = quizService.getQuizzesByTeacher(username);
            return ResponseEntity.ok(quizzes);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    // Get quiz by ID
    @GetMapping("/quiz/{id}")
    public ResponseEntity<?> getQuizById(@PathVariable Long id) {
        try {
            QuizResponse quiz = quizService.getQuizById(id);
            return ResponseEntity.ok(quiz);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    // Update quiz
    @PutMapping("/quiz/{id}")
    public ResponseEntity<?> updateQuiz(
            @PathVariable Long id,
            @Valid @RequestBody QuizRequest request,
            Authentication authentication
    ) {
        try {
            String username = authentication.getName();
            QuizResponse response = quizService.updateQuiz(id, request, username);
            return ResponseEntity.ok(new ApiResponse(true, "Quiz updated successfully", response));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    // Delete quiz
    @DeleteMapping("/quiz/{id}")
    public ResponseEntity<?> deleteQuiz(
            @PathVariable Long id,
            Authentication authentication
    ) {
        try {
            String username = authentication.getName();
            quizService.deleteQuiz(id, username);
            return ResponseEntity.ok(new ApiResponse(true, "Quiz deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    // Toggle quiz active status
    @PatchMapping("/quiz/{id}/toggle")
    public ResponseEntity<?> toggleQuizStatus(
            @PathVariable Long id,
            Authentication authentication
    ) {
        try {
            String username = authentication.getName();
            QuizResponse response = quizService.toggleQuizStatus(id, username);
            return ResponseEntity.ok(new ApiResponse(true, "Quiz status updated", response));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    // ============ QUESTION MANAGEMENT ============
    
    // Add question to quiz
    @PostMapping("/quiz/{quizId}/question")
    public ResponseEntity<?> addQuestion(
            @PathVariable Long quizId,
            @Valid @RequestBody QuestionRequest request,
            Authentication authentication
    ) {
        try {
            String username = authentication.getName();
            QuestionResponseWithAnswer response = questionService.addQuestion(quizId, request, username);
            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(new ApiResponse(true, "Question added successfully", response));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    // Get all questions for a quiz
    @GetMapping("/quiz/{quizId}/questions")
    public ResponseEntity<?> getQuestions(
            @PathVariable Long quizId,
            Authentication authentication
    ) {
        try {
            String username = authentication.getName();
            List<QuestionResponseWithAnswer> questions = questionService.getQuestionsForTeacher(quizId, username);
            return ResponseEntity.ok(questions);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    // Update question
    @PutMapping("/question/{id}")
    public ResponseEntity<?> updateQuestion(
            @PathVariable Long id,
            @Valid @RequestBody QuestionRequest request,
            Authentication authentication
    ) {
        try {
            String username = authentication.getName();
            QuestionResponseWithAnswer response = questionService.updateQuestion(id, request, username);
            return ResponseEntity.ok(new ApiResponse(true, "Question updated successfully", response));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    // Delete question
    @DeleteMapping("/question/{id}")
    public ResponseEntity<?> deleteQuestion(
            @PathVariable Long id,
            Authentication authentication
    ) {
        try {
            String username = authentication.getName();
            questionService.deleteQuestion(id, username);
            return ResponseEntity.ok(new ApiResponse(true, "Question deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    // ============ RESULTS MANAGEMENT ============
    
    // Get all results for a specific quiz
    @GetMapping("/quiz/{quizId}/results")
    public ResponseEntity<?> getQuizResults(
            @PathVariable Long quizId,
            Authentication authentication
    ) {
        try {
            String username = authentication.getName();
            List<ResultResponse> results = resultService.getResultsByQuiz(quizId, username);
            return ResponseEntity.ok(results);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }
}