export const quizQuestions = [
  {
    id: 1,
    type: "single",
    isCounted: true,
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
    isCounted: false, // The age question isn't numbered in the UI usually
    question: "¿Cuál es tu edad actual?",
    options: [
      { id: "18-24", text: "18-24" },
      { id: "25-34", text: "25-34" },
      { id: "35-44", text: "35-44" },
      { id: "45+", text: "45 o más" }
    ]
  },
  {
    id: "sp1",
    type: "interstitial",
    isCounted: false,
    title: "¡No estás solo!",
    text: "Más de 2.500.000 de personas han elegido Liven para transformar su bienestar y claridad mental.",
    buttonText: "Continuar"
  },
  {
    id: 3,
    type: "likert",
    isCounted: true,
    question: "A menudo me siento sin energía o con cansancio físico evidente.",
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
    isCounted: true,
    question: "Suelo procrastinar mis responsabilidades importantes hasta el último minuto.",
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
    isCounted: true,
    question: "Me distraigo fácilmente, incluso cuando intento enfocarme en una sola tarea.",
    options: [
      { id: "1", text: "Totalmente en desacuerdo" },
      { id: "2", text: "En desacuerdo" },
      { id: "3", text: "Neutral" },
      { id: "4", text: "De acuerdo" },
      { id: "5", text: "Totalmente de acuerdo" }
    ]
  },
  {
    id: "sp2",
    type: "interstitial",
    isCounted: false,
    title: "Vamos por buen camino",
    text: "Tus respuestas nos están ayudando a crear el plan perfecto adaptado a tus necesidades cognitivas.",
    buttonText: "Siguiente"
  },
  {
    id: 6,
    type: "single",
    isCounted: true,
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
    isCounted: true,
    question: "Tiendo a sentir inseguridad al hablar con los demás.",
    options: [
      { id: "si", text: "Sí", icon: "✓" },
      { id: "no", text: "No", icon: "✕" },
      { id: "nose", text: "No sé", icon: "?" }
    ]
  }
];
