"use client";

import React, { useState, useEffect } from "react";
import styles from "./Quiz.module.css";

export default function CheckoutOffer({ userName, FINAL_OFFER_URL }) {
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes (600 seconds)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (timeLeft % 60).toString().padStart(2, "0");

  const formattedDate = new Date();
  formattedDate.setMonth(formattedDate.getMonth() + 2);
  const targetMonth = formattedDate.toLocaleString('es-ES', { month: 'long', year: 'numeric' });

  return (
    <div className={`${styles.checkoutContainer} animate-fade-in`}>
      <div className={styles.timerBanner}>
        ⚠️ Ofertá Especial Reservada por {minutes}:{seconds}
      </div>

      <h1 className={styles.checkoutTitle}>
        Tu Plan Personalizado {userName ? `para ${userName}` : ''} está Listo
      </h1>
      <p className={styles.checkoutSubtitle}>
        Basado en tus resultados, hemos diseñado un camino paso a paso para ayudarte a lograr equilibrio y paz mental.
      </p>

      <div className={styles.chartContainer}>
        <h3 style={{ marginBottom: '20px', fontFamily: 'Playfair Display' }}>Resultados Proyectados para {targetMonth}</h3>
        
        <div className={styles.chartRow}>
          <div className={styles.chartLabel}>
            <span>Niveles de Energía</span>
            <span style={{ color: "var(--primary-color)" }}>+85%</span>
          </div>
          <div className={styles.chartBarBg}>
            <div className={styles.chartBarFill} style={{ width: '85%' }}></div>
          </div>
        </div>

        <div className={styles.chartRow}>
          <div className={styles.chartLabel}>
            <span>Manejo de Estrés</span>
            <span style={{ color: "var(--primary-color)" }}>+92%</span>
          </div>
          <div className={styles.chartBarBg}>
            <div className={styles.chartBarFill} style={{ width: '92%' }}></div>
          </div>
        </div>

        <div className={styles.chartRow}>
          <div className={styles.chartLabel}>
            <span>Equilibrio Emocional</span>
            <span style={{ color: "var(--primary-color)" }}>+78%</span>
          </div>
          <div className={styles.chartBarBg}>
            <div className={styles.chartBarFill} style={{ width: '78%' }}></div>
          </div>
        </div>
      </div>

      <div className={styles.pricingBox}>
        <div className={styles.discountBadge}>Ahorras 61% Hoy</div>
        <h3 className={styles.priceHeader}>Acceso Completo al Programa</h3>
        <div className={styles.priceDisplay}>
          $19.99 <span className={styles.priceStrike}>$51.99</span>
        </div>
        <p style={{ textAlign: "center", color: "var(--text-secondary)", marginBottom: "15px" }}>
          Facturado de forma segura. Cancela en cualquier momento.
        </p>
      </div>

      <h3 style={{ marginBottom: "20px", fontFamily: 'Playfair Display' }}>Lo que dicen nuestros usuarios</h3>
      
      <div className={styles.testimonialCard}>
        <div className={styles.stars}>★★★★★</div>
        <div className={styles.testimonialName}>María Gabriela</div>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
          "Literalmente cambió mi forma de enfrentar los problemas. Los ejercicios de 5 minutos al día me dieron la claridad que estaba buscando por meses."
        </p>
      </div>

      <div className={styles.testimonialCard}>
        <div className={styles.stars}>★★★★★</div>
        <div className={styles.testimonialName}>Carla T.</div>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
          "Muy fácil de seguir y sumamente efectivo. Al fin dejo de sobre-pensar antes de dormir."
        </p>
      </div>

      <div className={styles.guaranteeBlock}>
        🔒 Pago Seguro de 256-bits | Garantía de Satisfacción 
      </div>

      <div className={styles.fixedBottomBtn}>
        <button 
          className={styles.checkoutBtn} 
          onClick={() => window.location.href = FINAL_OFFER_URL}
        >
          OBTENER MI PLAN AHORA
        </button>
      </div>
    </div>
  );
}
