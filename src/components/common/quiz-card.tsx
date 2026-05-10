import { FileQuestion, Timer, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Quiz } from "@/types";

export function QuizCard({ quiz }: { quiz: Quiz }) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <FileQuestion className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold">{quiz.title}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge variant="outline">
                <Timer className="mr-1 h-3.5 w-3.5" />
                {quiz.timeLimitMinutes} min
              </Badge>
              <Badge variant="accent">
                <Trophy className="mr-1 h-3.5 w-3.5" />
                {quiz.passingScore}% pass
              </Badge>
            </div>
          </div>
        </div>
        <Button asChild className="mt-5 w-full">
          <Link to={`/quiz/${quiz.courseSlug}`}>Start quiz</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
