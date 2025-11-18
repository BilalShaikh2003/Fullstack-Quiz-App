package com.quizapp.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ResultResponse {
    
    private Long id;
    private Integer score;
    private Integer totalMarks;
    private Integer totalQuestions;
    private Integer correctAnswers;
    private Double percentage; // Calculated field
    private LocalDateTime attemptedAt;
    private String quizTitle;
    private String studentUsername; // For teacher view
}