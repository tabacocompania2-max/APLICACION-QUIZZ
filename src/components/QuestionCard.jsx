"use client";

import React, { useEffect, useState } from "react";
import styles from "./Quiz.module.css";

export default function QuestionCard({ questionData, onAnswer }) {
  const [isAnimating, setIsAnimating] = useState(false);

  // Re-trigger animation when question changes
  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 400);
    return () => clearTimeout(timer);
  }, [questionData.id]);

  const handleSelect = (answerId) => {
    onAnswer(questionData.id, answerId);
  };

  const animationClass = isAnimating ? "animate-slide-up" : "";

  return (
    <div className={`${styles.questionContainer} ${animationClass}`}>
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
          {questionData.options.map((opt) => (
            <div
              key={opt.id}
              className={styles.likertOption}
              onClick={() => handleSelect(opt.id)}
            >
              <div className={styles.likertCircle}>{opt.id}</div>
              <span className={styles.likertText}>{opt.text}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
