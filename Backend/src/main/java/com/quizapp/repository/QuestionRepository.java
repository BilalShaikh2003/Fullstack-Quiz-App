package com.quizapp.repository;

import com.quizapp.model.Question;
import com.quizapp.model.Quiz;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuestionRepository extends JpaRepository<Question, Long> {
    
    // Find all questions for a specific quiz
    List<Question> findByQuiz(Quiz quiz);
    
    // Find all questions by quiz ID
    List<Question> findByQuizId(Long quizId);
    
    // Count questions in a quiz
    Long countByQuizId(Long quizId);
}