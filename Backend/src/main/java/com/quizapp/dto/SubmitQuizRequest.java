package com.quizapp.dto;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SubmitQuizRequest {
    
    @NotNull(message = "Quiz ID is required")
    private Long quizId;
    
    @NotEmpty(message = "Answers cannot be empty")
    private Map<Long, String> answers; // Key: Question ID, Value: Selected option (A/B/C/D)
}