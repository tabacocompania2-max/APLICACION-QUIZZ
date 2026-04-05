export const quizQuestions = [
  {
    id: 1,
    type: "single",
    question: "¿Con qué género te identificas?",
    options: [
      { id: "mujer", text: "Mujer", icon: "👩" },
      { id: "hombre", text: "Hombre", icon: "👨" },
      { id: "otro", text: "Otro", icon: "🌈" }
    ]
  },
  {
    id: 2,
    type: "single",
    question: "¿Cuál es tu edad actual?",
    options: [
      { id: "18-24", text: "18-24" },
      { id: "25-34", text: "25-34" },
      { id: "35-44", text: "35-44" },
      { id: "45+", text: "45 o más" }
    ]
  },
  {
    id: 3,
    type: "likert",
    question: "A menudo me abruma la cantidad de trabajo que tengo que hacer.",
    options: [
      { id: "1", text: "Totalmente en desacuerdo" },
      { id: "2", text: "En desacuerdo" },
      { id: "3", text: "Neutral" },
      { id: "4", text: "De acuerdo" },
      { id: "5", text: "Totalmente de acuerdo" }
    ]
  },
  {
    id: 4,
    type: "likert",
    question: "A menudo me cuesta conseguir mis ambiciones debido al miedo a cometer errores y fracasar.",
    options: [
      { id: "1", text: "Totalmente en desacuerdo" },
      { id: "2", text: "En desacuerdo" },
      { id: "3", text: "Neutral" },
      { id: "4", text: "De acuerdo" },
      { id: "5", text: "Totalmente de acuerdo" }
    ]
  },
  {
    id: 5,
    type: "likert",
    question: "A menudo me resulta difícil tomar una decisión.",
    options: [
      { id: "1", text: "Totalmente en desacuerdo" },
      { id: "2", text: "En desacuerdo" },
      { id: "3", text: "Neutral" },
      { id: "4", text: "De acuerdo" },
      { id: "5", text: "Totalmente de acuerdo" }
    ]
  },
  {
    id: 6,
    type: "single",
    question: "¿Alguna vez has tenido dificultades para aceptar halagos porque no creías que fueran ciertos?",
    options: [
      { id: "siempre", text: "Casi siempre" },
      { id: "depende", text: "Depende" },
      { id: "nunca", text: "Para nada" },
      { id: "nose", text: "No sé" }
    ]
  },
  {
    id: 7,
    type: "single",
    question: "Tiendo a sentir inseguridad al hablar con los demás.",
    options: [
      { id: "si", text: "Sí", icon: "✓" },
      { id: "no", text: "No", icon: "✕" },
      { id: "nose", text: "No sé", icon: "?" }
    ]
  }
];
