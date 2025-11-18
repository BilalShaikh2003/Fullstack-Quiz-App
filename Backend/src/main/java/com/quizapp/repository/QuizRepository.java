package com.quizapp.repository;

import com.quizapp.model.Quiz;
import com.quizapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuizRepository extends JpaRepository<Quiz, Long> {
    
    // Find all quizzes created by a specific teacher
    List<Quiz> findByCreatedBy(User teacher);
    
    // Find all active quizzes
    List<Quiz> findByActiveTrue();
    
    // Find quizzes by title containing keyword
    List<Quiz> findByTitleContainingIgnoreCase(String keyword);
}