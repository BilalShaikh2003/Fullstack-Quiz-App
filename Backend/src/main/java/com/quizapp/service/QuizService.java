package com.quizapp.service;

import com.quizapp.dto.QuizRequest;
import com.quizapp.dto.QuizResponse;
import com.quizapp.exception.ResourceNotFoundException;
import com.quizapp.exception.UnauthorizedException;
import com.quizapp.model.Quiz;
import com.quizapp.model.User;
import com.quizapp.repository.QuestionRepository;
import com.quizapp.repository.QuizRepository;
import com.quizapp.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class QuizService {
    
    private final QuizRepository quizRepository;
    private final QuestionRepository questionRepository;
    private final UserRepository userRepository;
    
    // Create a new quiz
    public QuizResponse createQuiz(QuizRequest request, String username) {
        
        // Get the teacher who is creating the quiz
    	// In createQuiz method
    	User teacher = userRepository.findByUsername(username)
    	        .orElseThrow(() -> new ResourceNotFoundException("Teacher", "username", username));

        // Create quiz entity
        Quiz quiz = Quiz.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .duration(request.getDuration())
                .totalMarks(request.getTotalMarks())
                .active(request.getActive() != null ? request.getActive() : true)
                .createdBy(teacher)
                .build();
        
        // Save to database
        Quiz savedQuiz = quizRepository.save(quiz);
        
        // Convert to response DTO
        return convertToQuizResponse(savedQuiz);
    }
    
    // Get quiz by ID
    public QuizResponse getQuizById(Long quizId) {
    	Quiz quiz = quizRepository.findById(quizId)
    	        .orElseThrow(() -> new ResourceNotFoundException("Quiz", "id", quizId));

        return convertToQuizResponse(quiz);
    }
    
    // Get quiz entity by ID (for internal use)
    public Quiz getQuizEntityById(Long quizId) {
        return quizRepository.findById(quizId)
                .orElseThrow(() -> new RuntimeException("Quiz not found with id: " + quizId));
    }
    
    // Get all quizzes created by a specific teacher
    public List<QuizResponse> getQuizzesByTeacher(String username) {
        User teacher = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));
        
        return quizRepository.findByCreatedBy(teacher)
                .stream()
                .map(this::convertToQuizResponse)
                .collect(Collectors.toList());
    }
    
    // Get all active quizzes (for students)
    public List<QuizResponse> getAllActiveQuizzes() {
        return quizRepository.findByActiveTrue()
                .stream()
                .map(this::convertToQuizResponse)
                .collect(Collectors.toList());
    }
    
    // Get all quizzes (admin view)
    public List<QuizResponse> getAllQuizzes() {
        return quizRepository.findAll()
                .stream()
                .map(this::convertToQuizResponse)
                .collect(Collectors.toList());
    }
    
    // Update quiz
    public QuizResponse updateQuiz(Long quizId, QuizRequest request, String username) {
        
        // Get existing quiz
        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new RuntimeException("Quiz not found with id: " + quizId));
        
        // Verify the teacher owns this quiz
        if (!quiz.getCreatedBy().getUsername().equals(username)) {
            throw new UnauthorizedException("You don't have permission to update this quiz");
        }
        
        // Update fields
        quiz.setTitle(request.getTitle());
        quiz.setDescription(request.getDescription());
        quiz.setDuration(request.getDuration());
        quiz.setTotalMarks(request.getTotalMarks());
        
        if (request.getActive() != null) {
            quiz.setActive(request.getActive());
        }
        
        // Save updated quiz
        Quiz updatedQuiz = quizRepository.save(quiz);
        
        return convertToQuizResponse(updatedQuiz);
    }
    
    // Delete quiz
    public void deleteQuiz(Long quizId, String username) {
        
        // Get quiz
        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new RuntimeException("Quiz not found with id: " + quizId));
        
        // Verify the teacher owns this quiz
        if (!quiz.getCreatedBy().getUsername().equals(username)) {
            throw new RuntimeException("You don't have permission to delete this quiz");
        }
        
        // Delete quiz (cascade will delete questions and results)
        quizRepository.delete(quiz);
    }
    
    // Activate/Deactivate quiz
    public QuizResponse toggleQuizStatus(Long quizId, String username) {
        
        // Get quiz
        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new RuntimeException("Quiz not found with id: " + quizId));
        
        // Verify the teacher owns this quiz
        if (!quiz.getCreatedBy().getUsername().equals(username)) {
            throw new UnauthorizedException("You don't have permission to delete this quiz");
        }
        
        // Toggle active status
        quiz.setActive(!quiz.getActive());
        
        // Save
        Quiz updatedQuiz = quizRepository.save(quiz);
        
        return convertToQuizResponse(updatedQuiz);
    }
    
    // Search quizzes by title
    public List<QuizResponse> searchQuizzes(String keyword) {
        return quizRepository.findByTitleContainingIgnoreCase(keyword)
                .stream()
                .map(this::convertToQuizResponse)
                .collect(Collectors.toList());
    }
    
    // Helper method: Convert Quiz entity to QuizResponse DTO
    private QuizResponse convertToQuizResponse(Quiz quiz) {
        
        // Count questions in this quiz
        Long questionCount = questionRepository.countByQuizId(quiz.getId());
        
        return QuizResponse.builder()
                .id(quiz.getId())
                .title(quiz.getTitle())
                .description(quiz.getDescription())
                .duration(quiz.getDuration())
                .totalMarks(quiz.getTotalMarks())
                .active(quiz.getActive())
                .createdAt(quiz.getCreatedAt())
                .createdByUsername(quiz.getCreatedBy().getUsername())
                .questionCount(questionCount.intValue())
                .build();
    }
}