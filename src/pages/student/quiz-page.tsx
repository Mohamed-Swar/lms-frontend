import { ArrowRight, CheckCircle2, Timer, Trophy, XCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PageLoader } from "@/components/common/page-loader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useQuiz } from "@/hooks/use-courses";
import type { Quiz } from "@/types";

function QuizRunner({ quizData }: { quizData: Quiz }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(quizData.timeLimitMinutes * 60);
  const showResults = isSubmitted || remainingSeconds === 0;

  useEffect(() => {
    if (showResults) {
      return;
    }

    const timer = window.setInterval(() => {
      setRemainingSeconds((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [showResults]);

  const score = useMemo(() => {
    const correct = quizData.questions.filter((question) => answers[question.id] === question.correctIndex).length;
    return Math.round((correct / quizData.questions.length) * 100);
  }, [answers, quizData]);

  const question = quizData.questions[currentIndex];
  const progress = Math.round(((currentIndex + 1) / quizData.questions.length) * 100);
  const minutes = Math.floor(remainingSeconds / 60).toString().padStart(2, "0");
  const seconds = (remainingSeconds % 60).toString().padStart(2, "0");

  if (showResults) {
    const passed = score >= quizData.passingScore;

    return (
      <div className="mx-auto max-w-3xl">
        <Card className="overflow-hidden text-center">
          <CardContent className="p-8">
            <div className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full ${passed ? "bg-accent/10 text-accent" : "bg-destructive/10 text-destructive"}`}>
              {passed ? <Trophy className="h-10 w-10" /> : <XCircle className="h-10 w-10" />}
            </div>
            <h1 className="mt-6 text-3xl font-bold">{passed ? "Quiz passed" : "Keep practicing"}</h1>
            <p className="mt-2 text-muted-foreground">You scored {score}% on {quizData.title}.</p>
            <div className="mx-auto mt-6 max-w-sm">
              <Progress value={score} />
              <div className="mt-2 flex justify-between text-sm">
                <span>Passing score</span>
                <span>{quizData.passingScore}%</span>
              </div>
            </div>
            <div className="mt-8 space-y-3 text-left">
              {quizData.questions.map((item) => {
                const correct = answers[item.id] === item.correctIndex;
                return (
                  <div key={item.id} className="rounded-lg border border-border p-4">
                    <div className="flex items-start gap-3">
                      {correct ? <CheckCircle2 className="mt-0.5 h-5 w-5 text-accent" /> : <XCircle className="mt-0.5 h-5 w-5 text-destructive" />}
                      <div>
                        <p className="font-semibold">{item.prompt}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{item.explanation}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <Button asChild className="mt-8">
              <Link to="/student">
                Return to dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Card>
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Badge variant="secondary">Interactive quiz</Badge>
            <h1 className="mt-2 text-2xl font-bold">{quizData.title}</h1>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2 font-semibold">
            <Timer className="h-4 w-4 text-primary" />
            {minutes}:{seconds}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span>Question {currentIndex + 1} of {quizData.questions.length}</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} />
          </div>
          <h2 className="text-2xl font-bold">{question.prompt}</h2>
          <div className="mt-6 grid gap-3">
            {question.options.map((option, index) => {
              const selected = answers[question.id] === index;
              return (
                <button
                  key={option}
                  onClick={() => setAnswers((current) => ({ ...current, [question.id]: index }))}
                  className={`rounded-lg border p-4 text-left font-medium transition-colors ${
                    selected ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-muted"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
          <div className="mt-8 flex justify-between">
            <Button variant="outline" disabled={currentIndex === 0} onClick={() => setCurrentIndex((value) => value - 1)}>
              Previous
            </Button>
            {currentIndex === quizData.questions.length - 1 ? (
              <Button onClick={() => setIsSubmitted(true)}>Submit quiz</Button>
            ) : (
              <Button onClick={() => setCurrentIndex((value) => value + 1)}>
                Next
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function QuizPage() {
  const { courseSlug } = useParams();
  const { data: quizData, isLoading } = useQuiz(courseSlug);

  if (isLoading || !quizData) {
    return <PageLoader />;
  }

  return <QuizRunner quizData={quizData} />;
}

export default QuizPage;
