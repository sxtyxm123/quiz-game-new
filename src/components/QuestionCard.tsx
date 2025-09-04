import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Question } from "../data/questions";

interface QuestionCardProps {
  question: Question;
  selectedAnswer: number | null;
  onAnswerSelect: (answerIndex: number) => void;
  questionNumber: number;
}

export function QuestionCard({
  question,
  selectedAnswer,
  onAnswerSelect,
  questionNumber,
}: QuestionCardProps) {
  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-lg">
          {questionNumber}. {question.question}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <Button
              key={index}
              variant={selectedAnswer === index ? "default" : "outline"}
              className="w-full text-left justify-start p-4 h-auto transition-all duration-200"
              onClick={() => onAnswerSelect(index)}
              disabled={selectedAnswer !== null}
            >
              <span className="mr-3 font-medium">
                {String.fromCharCode(65 + index)}.
              </span>
              {option}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}