import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { CheckCircle, XCircle, RotateCcw } from "lucide-react";
import { Question } from "../data/questions";

interface ResultsPageProps {
  questions: Question[];
  userAnswers: (number | null)[];
  score: number;
  onRestart: () => void;
}

export function ResultsPage({
  questions,
  userAnswers,
  score,
  onRestart,
}: ResultsPageProps) {
  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Score Summary */}
      <Card className="text-center">
        <CardHeader>
          <CardTitle className="text-2xl">Quiz Complete! 🎉</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-3xl font-bold">
            {score} / {questions.length}
          </div>
          <div className="text-xl text-muted-foreground">
            {percentage}% Correct
          </div>
          <div className="flex justify-center">
            <Badge
              variant={percentage >= 70 ? "default" : "secondary"}
              className="text-sm px-4 py-1"
            >
              {percentage >= 90
                ? "Excellent!"
                : percentage >= 70
                ? "Good Job!"
                : percentage >= 50
                ? "Not Bad!"
                : "Keep Practicing!"}
            </Badge>
          </div>
          <Button onClick={onRestart} className="mt-4" size="lg">
            <RotateCcw className="mr-2 h-4 w-4" />
            Take Quiz Again
          </Button>
        </CardContent>
      </Card>

      {/* Detailed Results */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {questions.map((question, index) => {
              const userAnswer = userAnswers[index];
              const isCorrect = userAnswer === question.correctAnswer;

              return (
                <div
                  key={question.id}
                  className="p-4 border rounded-lg space-y-3"
                >
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <h3 className="font-medium mb-2">
                        {index + 1}. {question.question}
                      </h3>
                      
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">Your answer: </span>
                          <span
                            className={
                              isCorrect ? "text-green-600" : "text-red-600"
                            }
                          >
                            {userAnswer !== null
                              ? `${String.fromCharCode(65 + userAnswer)}. ${
                                  question.options[userAnswer]
                                }`
                              : "No answer selected"}
                          </span>
                        </div>
                        
                        {!isCorrect && (
                          <div>
                            <span className="text-muted-foreground">Correct answer: </span>
                            <span className="text-green-600">
                              {String.fromCharCode(65 + question.correctAnswer)}.{" "}
                              {question.options[question.correctAnswer]}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}