package com.quizapp.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "questions")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Question {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, length = 1000)
    private String questionText;
    
    @Column(nullable = false, length = 500)
    private String optionA;
    
    @Column(nullable = false, length = 500)
    private String optionB;
    
    @Column(nullable = false, length = 500)
    private String optionC;
    
    @Column(nullable = false, length = 500)
    private String optionD;
    
    @Column(nullable = false, length = 1)
    private String correctOption; // Store "A", "B", "C", or "D"
    
    @Column(nullable = false)
    @Builder.Default
    private Integer marks = 1; // Marks for this question (default 1)
    
    // Relationship: Many Questions belong to One Quiz
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "quiz_id", nullable = false)
    private Quiz quiz;
}