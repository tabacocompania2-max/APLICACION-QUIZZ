"use client";

import React, { useState } from "react";
import { quizQuestions } from "../data/quizQuestions";
import QuestionCard from "./QuestionCard";
import CalculatingScreen from "./CalculatingScreen";
import CheckoutOffer from "./CheckoutOffer";
import styles from "./Quiz.module.css";

export default function QuizApp() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isCalculating, setIsCalculating] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [userName, setUserName] = useState("");

  // Hardcode offer link. Replace with actual Hotmart link.
  const FINAL_OFFER_URL = "https://checkout.hotmart.com/"; 

  const currentQuestion = quizQuestions[currentIndex];

  // Calculate actual progress based on "isCounted" flags
  const totalCountedQuestions = quizQuestions.filter(q => q.isCounted).length;
  const currentCountedQuestions = quizQuestions
    .slice(0, currentIndex + 1)
    .filter(q => q.isCounted).length;
  
  // Progress clamping (avoid 0 or >100)
  const safeProgress = totalCountedQuestions > 0 
      ? Math.max(0, Math.min(100, (currentCountedQuestions / totalCountedQuestions) * 100))
      : 0;

  const navigateNext = () => {
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsCalculating(true);
    }
  };

  const handleAnswer = (questionId, answer) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
    
    // Specifically intercept "name" input to personalize the final checkout
    if (questionId === "name") {
      setUserName(answer);
    }

    // For inputs and multi-selects, we do not delay as they are triggered by a "Continuar" button click
    if (currentQuestion.type === "multi" || currentQuestion.type === "input") {
      navigateNext();
    } else {
      // Small delay to let the click animation finish before switching question
      setTimeout(() => {
        navigateNext();
      }, 350); 
    }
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
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <CheckoutOffer userName={userName} FINAL_OFFER_URL={FINAL_OFFER_URL} />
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

  // Header Logic: Hide progress bar on interstitial and input pages to mimic Liven logic
  const hideProgressBar = currentQuestion.type === "interstitial" || currentQuestion.type === "input";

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
        
        {!hideProgressBar && (
          <div className={styles.progressContainer}>
            <span className={styles.progressText}>
              {currentCountedQuestions} / {totalCountedQuestions}
            </span>
            <div className={styles.headerProgressBar}>
              <div 
                className={styles.headerProgressFill} 
                style={{ width: `${safeProgress}%` }} 
              ></div>
            </div>
          </div>
        )}
      </div>

      <QuestionCard 
        questionData={currentQuestion} 
        onAnswer={handleAnswer} 
        onContinue={handleContinue}
      />
    </div>
  );
}
