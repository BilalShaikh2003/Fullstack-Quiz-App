package com.quizapp.service;

import com.quizapp.dto.QuestionRequest;
import com.quizapp.dto.QuestionResponse;
import com.quizapp.dto.QuestionResponseWithAnswer;
import com.quizapp.exception.BadRequestException;
import com.quizapp.exception.ResourceNotFoundException;
import com.quizapp.exception.UnauthorizedException;
import com.quizapp.model.Question;
import com.quizapp.model.Quiz;
import com.quizapp.repository.QuestionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class QuestionService {
    
    private final QuestionRepository questionRepository;
    private final QuizService quizService;
    
    // Add question to quiz
    public QuestionResponseWithAnswer addQuestion(Long quizId, QuestionRequest request, String username) {
        
        // Get quiz and verify ownership
        Quiz quiz = quizService.getQuizEntityById(quizId);
        
        if (!quiz.getCreatedBy().getUsername().equals(username)) {
            throw new UnauthorizedException("You don't have permission to add questions to this quiz");
        }
        
        // Create question entity
        Question question = Question.builder()
                .questionText(request.getQuestionText())
                .optionA(request.getOptionA())
                .optionB(request.getOptionB())
                .optionC(request.getOptionC())
                .optionD(request.getOptionD())
                .correctOption(request.getCorrectOption().toUpperCase())
                .marks(request.getMarks() != null ? request.getMarks() : 1)
                .quiz(quiz)
                .build();
        
        // Save to database
        Question savedQuestion = questionRepository.save(question);
        
        // Return with correct answer (for teacher)
        return convertToQuestionResponseWithAnswer(savedQuestion);
    }
    
    // Get all questions for a quiz (for teachers - includes correct answers)
    public List<QuestionResponseWithAnswer> getQuestionsForTeacher(Long quizId, String username) {
        
        // Get quiz and verify ownership
        Quiz quiz = quizService.getQuizEntityById(quizId);
        
        if (!quiz.getCreatedBy().getUsername().equals(username)) {
            throw new RuntimeException("You don't have permission to view questions of this quiz");
        }
        
        return questionRepository.findByQuizId(quizId)
                .stream()
                .map(this::convertToQuestionResponseWithAnswer)
                .collect(Collectors.toList());
    }
    
    // Get all questions for a quiz (for students - NO correct answers)
    public List<QuestionResponse> getQuestionsForStudent(Long quizId) {
        
        // Get quiz
        Quiz quiz = quizService.getQuizEntityById(quizId);
        
        // Check if quiz is active
        if (!quiz.getActive()) {
            throw new BadRequestException("This quiz is not active");
        }
        
        return questionRepository.findByQuizId(quizId)
                .stream()
                .map(this::convertToQuestionResponse)
                .collect(Collectors.toList());
    }
    
    // Update question
    public QuestionResponseWithAnswer updateQuestion(Long questionId, QuestionRequest request, String username) {
        
        // Get question
    	Question question = questionRepository.findById(questionId)
    	        .orElseThrow(() -> new ResourceNotFoundException("Question", "id", questionId));

    	if (!question.getQuiz().getCreatedBy().getUsername().equals(username)) {
    	    throw new UnauthorizedException("You don't have permission to update this question");
    	}
        
        // Update fields
        question.setQuestionText(request.getQuestionText());
        question.setOptionA(request.getOptionA());
        question.setOptionB(request.getOptionB());
        question.setOptionC(request.getOptionC());
        question.setOptionD(request.getOptionD());
        question.setCorrectOption(request.getCorrectOption().toUpperCase());
        
        if (request.getMarks() != null) {
            question.setMarks(request.getMarks());
        }
        
        // Save
        Question updatedQuestion = questionRepository.save(question);
        
        return convertToQuestionResponseWithAnswer(updatedQuestion);
    }
    
    // Delete question
    public void deleteQuestion(Long questionId, String username) {
        
        // Get question
        Question question = questionRepository.findById(questionId)
                .orElseThrow(() -> new RuntimeException("Question not found with id: " + questionId));
        
        // Verify ownership
        if (!question.getQuiz().getCreatedBy().getUsername().equals(username)) {
            throw new RuntimeException("You don't have permission to delete this question");
        }
        
        // Delete
        questionRepository.delete(question);
    }
    
    // Get question by ID (internal use)
    public Question getQuestionEntityById(Long questionId) {
        return questionRepository.findById(questionId)
                .orElseThrow(() -> new RuntimeException("Question not found with id: " + questionId));
    }
    
    // Helper: Convert to QuestionResponse (NO correct answer - for students)
    private QuestionResponse convertToQuestionResponse(Question question) {
        return QuestionResponse.builder()
                .id(question.getId())
                .questionText(question.getQuestionText())
                .optionA(question.getOptionA())
                .optionB(question.getOptionB())
                .optionC(question.getOptionC())
                .optionD(question.getOptionD())
                .marks(question.getMarks())
                .build();
    }
    
    // Helper: Convert to QuestionResponseWithAnswer (includes correct answer - for teachers)
    private QuestionResponseWithAnswer convertToQuestionResponseWithAnswer(Question question) {
        return QuestionResponseWithAnswer.builder()
                .id(question.getId())
                .questionText(question.getQuestionText())
                .optionA(question.getOptionA())
                .optionB(question.getOptionB())
                .optionC(question.getOptionC())
                .optionD(question.getOptionD())
                .correctOption(question.getCorrectOption())
                .marks(question.getMarks())
                .build();
    }
}