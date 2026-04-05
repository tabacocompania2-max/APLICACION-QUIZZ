"use client";

import React, { useEffect, useState } from "react";
import styles from "./Quiz.module.css";

const steps = [
  "Analizando tus respuestas...",
  "Evaluando perfil psicológico...",
  "Procesando recomendaciones...",
  "Creando plan personalizado..."
];

export default function CalculatingScreen({ onComplete }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    // Reveal a step every 1.5 seconds
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < steps.length) {
          return prev + 1;
        }
        return prev;
      });
    }, 1500);

    // After all steps + 1 sec, finish
    const totalTime = steps.length * 1500 + 1000;
    const timeout = setTimeout(() => {
      onComplete();
    }, totalTime);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  return (
    <div className={styles.calculatingContainer}>
      <div className={styles.spinner}></div>
      <h2 className={styles.calcTitle}>Calculando tus resultados</h2>
      
      <div className={styles.checkList}>
        {steps.map((text, index) => {
          const isActive = index < currentStepIndex;
          return (
            <div key={index} className={`${styles.checkItem} ${isActive ? styles.active : ""}`}>
              <div className={styles.checkIcon}>✓</div>
              <span>{text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
