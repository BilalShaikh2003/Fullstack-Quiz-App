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
public class QuizResponse {
    
    private Long id;
    private String title;
    private String description;
    private Integer duration;
    private Integer totalMarks;
    private Boolean active;
    private LocalDateTime createdAt;
    private String createdByUsername; // Teacher's username
    private Integer questionCount; // Total number of questions
}