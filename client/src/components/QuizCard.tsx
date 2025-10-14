import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CheckCircle2, XCircle, AlertCircle } from "lucide-react";

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

interface QuizCardProps {
  question: QuizQuestion;
  onAnswer: (isCorrect: boolean) => void;
  showFeedback?: boolean;
}

export function QuizCard({ question, onAnswer, showFeedback = false }: QuizCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleSubmit = () => {
    const answerIndex = parseInt(selectedAnswer);
    const correct = answerIndex === question.correctAnswer;
    setIsCorrect(correct);
    setSubmitted(true);
    onAnswer(correct);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-start gap-2">
          <AlertCircle className="h-5 w-5 mt-0.5 text-primary shrink-0" />
          <span>{question.question}</span>
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <RadioGroup
          value={selectedAnswer}
          onValueChange={setSelectedAnswer}
          disabled={submitted}
          className="space-y-3"
        >
          {question.options.map((option, index) => {
            const showCorrect = submitted && index === question.correctAnswer;
            const showIncorrect = submitted && index === parseInt(selectedAnswer) && !isCorrect;
            
            return (
              <div
                key={index}
                className={`flex items-center space-x-3 p-3 rounded-md border transition-colors ${
                  showCorrect ? 'border-chart-3 bg-chart-3/10' :
                  showIncorrect ? 'border-destructive bg-destructive/10' :
                  'border-border hover-elevate'
                }`}
              >
                <RadioGroupItem value={index.toString()} id={`option-${index}`} data-testid={`radio-option-${index}`} />
                <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                  {option}
                </Label>
                {showCorrect && <CheckCircle2 className="h-5 w-5 text-chart-3" />}
                {showIncorrect && <XCircle className="h-5 w-5 text-destructive" />}
              </div>
            );
          })}
        </RadioGroup>
      </CardContent>
      
      <CardFooter>
        <Button
          onClick={handleSubmit}
          disabled={!selectedAnswer || submitted}
          className="w-full"
          data-testid="button-submit-answer"
        >
          {submitted ? 'Respuesta enviada' : 'Verificar respuesta'}
        </Button>
      </CardFooter>
    </Card>
  );
}
