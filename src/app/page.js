import QuizApp from "@/components/QuizApp";

export const metadata = {
  title: "Bienestar y Perfil Psicológico | Evaluación",
  description: "Descubre tu perfil y recibe un plan personalizado.",
};

export default function Home() {
  return (
    <main>
      <QuizApp />
    </main>
  );
}
