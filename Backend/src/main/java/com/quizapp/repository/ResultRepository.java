package com.quizapp.repository;

import com.quizapp.model.Quiz;
import com.quizapp.model.Result;
import com.quizapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ResultRepository extends JpaRepository<Result, Long> {
    
    // Find all results for a specific student
    List<Result> findByStudent(User student);
    
    // Find all results for a specific quiz
    List<Result> findByQuiz(Quiz quiz);
    
    // Find result for a specific student and quiz
    Optional<Result> findByStudentAndQuiz(User student, Quiz quiz);
    
    // Find all results by student ID
    List<Result> findByStudentId(Long studentId);
    
    // Find all results by quiz ID
    List<Result> findByQuizId(Long quizId);
}