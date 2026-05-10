import { CheckCircle2, ChevronRight, FileText, Maximize2, NotebookPen, PlayCircle, Volume2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import { PageLoader } from "@/components/common/page-loader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { useCourse } from "@/hooks/use-courses";

function LearningPage() {
  const { slug } = useParams();
  const { data: course, isLoading } = useCourse(slug);
  const lessons = useMemo(() => course?.modules.flatMap((module) => module.lessons) ?? [], [course]);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());

  if (isLoading || !course) {
    return <PageLoader />;
  }

  const activeLesson = lessons.find((lesson) => lesson.id === activeLessonId) ?? lessons[0];
  const completedCount = lessons.filter((lesson) => lesson.completed || completedLessons.has(lesson.id)).length;
  const progress = Math.round((completedCount / lessons.length) * 100);

  const markComplete = () => {
    setCompletedLessons((current) => new Set(current).add(activeLesson.id));
    toast.success("Lesson completed", { description: "Progress has been updated locally." });
  };

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      <section className="space-y-5">
        <Card className="overflow-hidden">
          <div className="relative aspect-video bg-slate-950">
            <img src={course.cover} alt={course.title} className="h-full w-full object-cover opacity-55" />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-primary shadow-glow" aria-label="Play lesson">
                <PlayCircle className="h-10 w-10" />
              </button>
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-lg border border-white/15 bg-black/35 px-4 py-3 text-white backdrop-blur">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{activeLesson.title}</p>
                <p className="text-xs text-white/65">{course.title}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="glass" size="icon" aria-label="Volume">
                  <Volume2 className="h-4 w-4" />
                </Button>
                <Button variant="glass" size="icon" aria-label="Fullscreen">
                  <Maximize2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Badge variant="secondary">{activeLesson.type}</Badge>
                <h1 className="mt-3 text-2xl font-bold">{activeLesson.title}</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Follow the implementation walkthrough, then mark the lesson complete to update your progress.
                </p>
              </div>
              <Button onClick={markComplete}>
                <CheckCircle2 className="h-4 w-4" />
                Complete lesson
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-5 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Lesson content
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                This lesson focuses on connecting frontend behavior to durable backend contracts. The UI remains responsive while API work runs through the shared service layer.
              </p>
              <p>
                Key checkpoints include optimistic states, error handling, token refresh, and clear feedback after each learner action.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <NotebookPen className="h-5 w-5 text-accent" />
                Private notes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea placeholder="Capture implementation details, questions, or next actions..." />
              <Button variant="outline" className="mt-3">Save notes</Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <aside className="space-y-5">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-bold">Course progress</h2>
              <span className="text-sm font-semibold">{progress}%</span>
            </div>
            <Progress value={progress} className="mt-3" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Lesson navigation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {course.modules.map((module) => (
              <div key={module.id}>
                <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">{module.title}</p>
                <div className="space-y-2">
                  {module.lessons.map((lesson) => {
                    const isActive = lesson.id === activeLesson.id;
                    const isComplete = lesson.completed || completedLessons.has(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => setActiveLessonId(lesson.id)}
                        className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors ${
                          isActive ? "border-primary bg-primary/10" : "border-border hover:bg-muted"
                        }`}
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-card">
                          {isComplete ? <CheckCircle2 className="h-4 w-4 text-accent" /> : <PlayCircle className="h-4 w-4 text-primary" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold">{lesson.title}</span>
                          <span className="text-xs text-muted-foreground">{lesson.duration}</span>
                        </span>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Button asChild variant="outline" className="w-full">
          <Link to={`/quiz/${course.slug}`}>Take module quiz</Link>
        </Button>
      </aside>
    </div>
  );
}

export default LearningPage;
