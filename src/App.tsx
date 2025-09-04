import { useState } from "react";
import { Quiz } from "./components/Quiz";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { BookOpen, Brain, Trophy, Clock } from "lucide-react";

export default function App() {
  const [quizStarted, setQuizStarted] = useState(false);

  if (quizStarted) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="container mx-auto py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl mb-2">Knowledge Quiz</h1>
            <p className="text-muted-foreground">
              Test your knowledge with our interactive quiz
            </p>
          </div>
          <Quiz />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl mx-auto">
        <Card className="text-center">
          <CardHeader className="space-y-4">
            <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <Brain className="h-8 w-8 text-primary-foreground" />
            </div>
            <CardTitle className="text-3xl">Welcome to Knowledge Quiz</CardTitle>
            <p className="text-muted-foreground text-lg">
              Challenge yourself with 10 interesting questions covering various topics!
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex flex-col items-center p-4 bg-secondary/50 rounded-lg">
                <BookOpen className="h-6 w-6 mb-2 text-primary" />
                <span className="font-medium">10 Questions</span>
                <span className="text-muted-foreground text-xs">Multiple choice</span>
              </div>
              
              <div className="flex flex-col items-center p-4 bg-secondary/50 rounded-lg">
                <Clock className="h-6 w-6 mb-2 text-primary" />
                <span className="font-medium">No Time Limit</span>
                <span className="text-muted-foreground text-xs">Take your time</span>
              </div>
              
              <div className="flex flex-col items-center p-4 bg-secondary/50 rounded-lg">
                <Trophy className="h-6 w-6 mb-2 text-primary" />
                <span className="font-medium">Instant Results</span>
                <span className="text-muted-foreground text-xs">See your score</span>
              </div>
            </div>

            {/* Instructions */}
            <div className="text-left space-y-2 p-4 bg-muted/30 rounded-lg">
              <h3 className="font-medium mb-2">How it works:</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Read each question carefully</li>
                <li>• Select one answer from four options</li>
                <li>• Use Previous/Next buttons to navigate</li>
                <li>• Review your results at the end</li>
              </ul>
            </div>

            <Button
              size="lg"
              onClick={() => setQuizStarted(true)}
              className="w-full md:w-auto px-8"
            >
              Start Quiz
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}