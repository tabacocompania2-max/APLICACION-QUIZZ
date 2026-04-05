"use client";

import React, { useState } from "react";
import { quizQuestions } from "../data/quizQuestions";
import QuestionCard from "./QuestionCard";
import CalculatingScreen from "./CalculatingScreen";
import styles from "./Quiz.module.css";

export default function QuizApp() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isCalculating, setIsCalculating] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  // Hardcode offer link. Replace with actual final link.
  const FINAL_OFFER_URL = "https://checkout.hotmart.com/"; 

  const currentQuestion = quizQuestions[currentIndex];

  // Calculate actual progress based on "isCounted" flags
  const totalCountedQuestions = quizQuestions.filter(q => q.isCounted).length;
  const currentCountedQuestions = quizQuestions
    .slice(0, currentIndex + 1)
    .filter(q => q.isCounted).length;
  
  const progressPercentage = (currentCountedQuestions / totalCountedQuestions) * 100;

  const navigateNext = () => {
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsCalculating(true);
    }
  };

  const handleAnswer = (questionId, answerId) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answerId }));
    
    // Smooth delay before next to allow user to see button active state
    setTimeout(() => {
      navigateNext();
    }, 400);
  };

  const handleContinue = () => {
    navigateNext();
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleCalculationComplete = () => {
    setIsCalculating(false);
    setIsFinished(true);
    // Directly redirect for seamless experience
    window.location.href = FINAL_OFFER_URL;
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div style={{ textAlign: "center", marginTop: "100px", opacity: 0 }} className="animate-fade-in">
          <h2 style={{fontFamily: 'Playfair Display'}}>Redirigiendo a tus resultados...</h2>
        </div>
      </div>
    );
  }

  if (isCalculating) {
    return (
      <div className={styles.container}>
        <CalculatingScreen onComplete={handleCalculationComplete} />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button 
          className={styles.backButton} 
          onClick={handleBack}
          style={{ visibility: currentIndex === 0 ? "hidden" : "visible" }}
        >
          ← Atrás
        </button>
        <span className={styles.logo}>liven</span>
        <div className={styles.progressContainer}>
          <span className={styles.progressText}>
            {currentCountedQuestions} / {totalCountedQuestions}
          </span>
          <div className={styles.headerProgressBar}>
            <div 
              className={styles.headerProgressFill} 
              style={{ width: `${progressPercentage}%` }} 
            ></div>
          </div>
        </div>
      </div>

      <QuestionCard 
        questionData={currentQuestion} 
        onAnswer={handleAnswer} 
        onContinue={handleContinue}
      />
    </div>
  );
}
