package com.quizapp.exception;

public class QuizAlreadyAttemptedException extends RuntimeException {
    
    /**
	 * 
	 */
	private static final long serialVersionUID = 1L;

	public QuizAlreadyAttemptedException(String message) {
        super(message);
    }
    
    public QuizAlreadyAttemptedException() {
        super("You have already attempted this quiz");
    }
}