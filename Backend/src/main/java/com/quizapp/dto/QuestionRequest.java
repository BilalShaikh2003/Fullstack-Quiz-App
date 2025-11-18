package com.quizapp.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class QuestionRequest {
    
    @NotBlank(message = "Question text is required")
    @Size(max = 1000, message = "Question text cannot exceed 1000 characters")
    private String questionText;
    
    @NotBlank(message = "Option A is required")
    @Size(max = 500, message = "Option A cannot exceed 500 characters")
    private String optionA;
    
    @NotBlank(message = "Option B is required")
    @Size(max = 500, message = "Option B cannot exceed 500 characters")
    private String optionB;
    
    @NotBlank(message = "Option C is required")
    @Size(max = 500, message = "Option C cannot exceed 500 characters")
    private String optionC;
    
    @NotBlank(message = "Option D is required")
    @Size(max = 500, message = "Option D cannot exceed 500 characters")
    private String optionD;
    
    @NotBlank(message = "Correct option is required")
    @Pattern(regexp = "^[A-D]$", message = "Correct option must be A, B, C, or D")
    private String correctOption;
    
    @Min(value = 1, message = "Marks must be at least 1")
    private Integer marks = 1;
}