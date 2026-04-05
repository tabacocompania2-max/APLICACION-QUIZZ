"use client";

import React, { useEffect, useState } from "react";
import styles from "./Quiz.module.css";

export default function QuestionCard({ questionData, onAnswer, onContinue }) {
  const [isAnimating, setIsAnimating] = useState(false);
  
  // State for multi-select and inputs
  const [multiSelection, setMultiSelection] = useState([]);
  const [inputValue, setInputValue] = useState("");

  // Reset internal states and trigger smooth transition when question changes
  useEffect(() => {
    setIsAnimating(true);
    setMultiSelection([]);
    setInputValue("");
    const timer = setTimeout(() => setIsAnimating(false), 400);
    return () => clearTimeout(timer);
  }, [questionData.id]);

  const handleSingleSelect = (answerId) => {
    onAnswer(questionData.id, answerId);
  };

  const handleMultiSelectToggle = (answerId) => {
    setMultiSelection(prev => 
      prev.includes(answerId) 
        ? prev.filter(id => id !== answerId) 
        : [...prev, answerId]
    );
  };

  const submitMultiOrInput = () => {
    if (questionData.type === "multi" && multiSelection.length > 0) {
      onAnswer(questionData.id, multiSelection);
    } else if (questionData.type === "input" && inputValue.trim() !== "") {
      onAnswer(questionData.id, inputValue);
    }
  };

  const animationClass = isAnimating ? "animate-fade-in" : "";

  // 1. Interstitial / Social Proof screen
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

  // 2. Form Questions
  return (
    <div className={`${styles.questionWrapper} ${animationClass}`}>
      <h2 className={styles.questionTitle}>{questionData.question}</h2>

      {questionData.type === "single" && (
        <div className={styles.optionsGrid}>
          {questionData.options.map((opt) => (
            <button
              key={opt.id}
              className={styles.optionButton}
              onClick={() => handleSingleSelect(opt.id)}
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
              onClick={() => handleSingleSelect(opt.id)}
            >
              <div className={styles.likertCircle}>{idx + 1}</div>
              <span className={styles.likertText}>{opt.text}</span>
            </div>
          ))}
        </div>
      )}

      {questionData.type === "multi" && (
        <div className={styles.optionsGrid}>
          {questionData.options.map((opt) => {
            const isSelected = multiSelection.includes(opt.id);
            return (
              <button
                key={opt.id}
                className={`${styles.optionButton} ${isSelected ? styles.selected : ""}`}
                onClick={() => handleMultiSelectToggle(opt.id)}
              >
                <span>{opt.text}</span>
              </button>
            );
          })}
          <button 
            className={styles.primaryButton} 
            style={{ marginTop: '20px', opacity: multiSelection.length > 0 ? 1 : 0.5 }}
            onClick={submitMultiOrInput}
            disabled={multiSelection.length === 0}
          >
            Continuar
          </button>
        </div>
      )}

      {questionData.type === "input" && (
        <div className={styles.optionsGrid}>
          {questionData.description && (
            <p className={styles.inputDescription}>{questionData.description}</p>
          )}
          <input 
            type={questionData.inputType || "text"}
            className={styles.inputField}
            placeholder={questionData.placeholder}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button 
            className={styles.primaryButton} 
            style={{ opacity: inputValue.trim() !== "" ? 1 : 0.5 }}
            onClick={submitMultiOrInput}
            disabled={inputValue.trim() === ""}
          >
            {questionData.buttonText || "Continuar"}
          </button>
        </div>
      )}
    </div>
  );
}
