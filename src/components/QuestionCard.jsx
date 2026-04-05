"use client";

import React, { useEffect, useState } from "react";
import styles from "./Quiz.module.css";

export default function QuestionCard({ questionData, onAnswer, onContinue }) {
  const [isAnimating, setIsAnimating] = useState(false);

  // Trigger smooth transition animation when question changes
  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 500);
    return () => clearTimeout(timer);
  }, [questionData.id]);

  const handleSelect = (answerId) => {
    onAnswer(questionData.id, answerId);
  };

  const animationClass = isAnimating ? "animate-fade-in" : "";

  // Render Interstitial / Social Proof screen
  if (questionData.type === "interstitial") {
    return (
      <div className={`${styles.questionWrapper} ${animationClass}`}>
        <div className={styles.interstitialContainer}>
          <h2 className={styles.interstitialTitle}>{questionData.title}</h2>
          <p className={styles.interstitialText}>{questionData.text}</p>
          <button className={styles.primaryButton} onClick={onContinue}>
            {questionData.buttonText}
          </button>
        </div>
      </div>
    );
  }

  // Render Form Questions
  return (
    <div className={`${styles.questionWrapper} ${animationClass}`}>
      <h2 className={styles.questionTitle}>{questionData.question}</h2>

      {questionData.type === "single" && (
        <div className={styles.optionsGrid}>
          {questionData.options.map((opt) => (
            <button
              key={opt.id}
              className={styles.optionButton}
              onClick={() => handleSelect(opt.id)}
            >
              {opt.icon && <span className={styles.optionIcon}>{opt.icon}</span>}
              <span>{opt.text}</span>
            </button>
          ))}
        </div>
      )}

      {questionData.type === "likert" && (
        <div className={styles.likertContainer}>
          {questionData.options.map((opt, idx) => (
            <div
              key={opt.id}
              className={styles.likertOption}
              onClick={() => handleSelect(opt.id)}
            >
              <div className={styles.likertCircle}>{idx + 1}</div>
              <span className={styles.likertText}>{opt.text}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
