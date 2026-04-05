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

  const progressPercentage = ((currentIndex + 1) / quizQuestions.length) * 100;

  const handleAnswer = (questionId, answerId) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answerId }));
    
    setTimeout(() => {
      if (currentIndex < quizQuestions.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        setIsCalculating(true);
      }
    }, 300); // Small delay to let the click animation finish before switching question
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleCalculationComplete = () => {
    setIsCalculating(false);
    setIsFinished(true);
    // Redirect to final offer page
    window.location.href = FINAL_OFFER_URL;
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div style={{ textAlign: "center", marginTop: "100px" }}>
          <h2>Redirigiendo a tus resultados...</h2>
          <p>Si no eres redirigido, <a href={FINAL_OFFER_URL}>haz clic aquí</a></p>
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

  const currentQuestion = quizQuestions[currentIndex];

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
        <span className={styles.progressText}>
          {currentIndex + 1} / {quizQuestions.length}
        </span>
      </div>

      <div className={styles.progressBarContainer}>
        <div 
          className={styles.progressBar} 
          style={{ width: `${progressPercentage}%` }} 
        ></div>
      </div>

      <QuestionCard 
        questionData={currentQuestion} 
        onAnswer={handleAnswer} 
      />
    </div>
  );
}
