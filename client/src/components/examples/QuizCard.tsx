import { QuizCard } from '../QuizCard';

export default function QuizCardExample() {
  const sampleQuestion = {
    id: "q1",
    question: "¿Cuál es el equipo de protección personal (EPP) obligatorio en zonas de construcción?",
    options: [
      "Casco, guantes y zapatos de seguridad",
      "Solo casco",
      "Chaleco reflectante únicamente",
      "No es necesario usar EPP"
    ],
    correctAnswer: 0
  };

  return (
    <div className="p-8 max-w-2xl">
      <QuizCard
        question={sampleQuestion}
        onAnswer={(isCorrect) => console.log('Answer correct:', isCorrect)}
        showFeedback={true}
      />
    </div>
  );
}
