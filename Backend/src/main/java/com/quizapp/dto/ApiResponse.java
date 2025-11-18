package com.quizapp.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApiResponse {
    
    private Boolean success;
    private String message;
    private Object data;
    
    // Constructor for success response
    public ApiResponse(Boolean success, String message) {
        this.success = success;
        this.message = message;
    }
}