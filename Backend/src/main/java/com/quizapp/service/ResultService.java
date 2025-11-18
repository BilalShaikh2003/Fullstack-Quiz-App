package com.quizapp.service;

import com.quizapp.dto.ResultResponse;
import com.quizapp.dto.SubmitQuizRequest;
import com.quizapp.exception.BadRequestException;
import com.quizapp.exception.QuizAlreadyAttemptedException;
import com.quizapp.exception.ResourceNotFoundException;
import com.quizapp.exception.UnauthorizedException;
import com.quizapp.model.Question;
import com.quizapp.model.Quiz;
import com.quizapp.model.Result;
import com.quizapp.model.User;
import com.quizapp.repository.QuestionRepository;
import com.quizapp.repository.ResultRepository;
import com.quizapp.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class ResultService {
    
    private final ResultRepository resultRepository;
    private final UserRepository userRepository;
    private final QuizService quizService;
    private final QuestionRepository questionRepository;
    
    // Submit quiz and calculate score
    public ResultResponse submitQuiz(SubmitQuizRequest request, String username) {
        
        // Get student
        User student = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        
        // Get quiz
        Quiz quiz = quizService.getQuizEntityById(request.getQuizId());
        
        // Check if quiz is active
        if (!quiz.getActive()) {
            throw new BadRequestException("This quiz is not active");
        }
        
        // Check if student has already attempted this quiz
        if (resultRepository.findByStudentAndQuiz(student, quiz).isPresent()) {
            throw new QuizAlreadyAttemptedException();
        }
        
        // Get all questions for this quiz
        List<Question> questions = questionRepository.findByQuizId(request.getQuizId());
        
        if (questions.isEmpty()) {
            throw new  BadRequestException("This quiz has no questions");
        }
        
        // Calculate score
        int score = 0;
        int correctAnswers = 0;
        int totalQuestions = questions.size();
        int totalMarks = 0;
        
        Map<Long, String> submittedAnswers = request.getAnswers();
        
        for (Question question : questions) {
            totalMarks += question.getMarks();
            
            // Get submitted answer for this question
            String submittedAnswer = submittedAnswers.get(question.getId());
            
            if (submittedAnswer != null && 
                submittedAnswer.trim().equalsIgnoreCase(question.getCorrectOption())) {
                score += question.getMarks();
                correctAnswers++;
            }
        }
        
        // Create result entity
        Result result = Result.builder()
                .student(student)
                .quiz(quiz)
                .score(score)
                .totalMarks(totalMarks)
                .totalQuestions(totalQuestions)
                .correctAnswers(correctAnswers)
                .build();
        
        // Save result
        Result savedResult = resultRepository.save(result);
        
        // Return response
        return convertToResultResponse(savedResult);
    }
    
    // Get all results for a specific quiz (for teacher)
    public List<ResultResponse> getResultsByQuiz(Long quizId, String username) {
        
        // Verify the teacher owns this quiz
        var quiz = quizService.getQuizEntityById(quizId);
        
        if (!quiz.getCreatedBy().getUsername().equals(username)) {
            throw new UnauthorizedException("You don't have permission to view results of this quiz");
        }
        
        return resultRepository.findByQuizId(quizId)
                .stream()
                .map(this::convertToResultResponse)
                .collect(Collectors.toList());
    }
    
    // Get all results for a student
    public List<ResultResponse> getResultsByStudent(String username) {
        
        User student = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        
        return resultRepository.findByStudent(student)
                .stream()
                .map(this::convertToResultResponse)
                .collect(Collectors.toList());
    }
    
    // Get result by ID
    public ResultResponse getResultById(Long resultId) {
        Result result = resultRepository.findById(resultId)
                .orElseThrow(() -> new RuntimeException("Result not found with id: " + resultId));
        
        return convertToResultResponse(result);
    }
    
    // Check if student has already attempted a quiz
    public boolean hasAttemptedQuiz(String username, Long quizId) {
        User student = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        
        Quiz quiz = quizService.getQuizEntityById(quizId);
        
        return resultRepository.findByStudentAndQuiz(student, quiz).isPresent();
    }
    
    // Helper: Convert Result entity to ResultResponse DTO
    private ResultResponse convertToResultResponse(Result result) {
        
        // Calculate percentage
        double percentage = (result.getScore() * 100.0) / result.getTotalMarks();
        
        return ResultResponse.builder()
                .id(result.getId())
                .score(result.getScore())
                .totalMarks(result.getTotalMarks())
                .totalQuestions(result.getTotalQuestions())
                .correctAnswers(result.getCorrectAnswers())
                .percentage(Math.round(percentage * 100.0) / 100.0)
                .attemptedAt(result.getAttemptedAt())
                .quizTitle(result.getQuiz().getTitle())
                .studentUsername(result.getStudent().getUsername())
                .build();
    }
}