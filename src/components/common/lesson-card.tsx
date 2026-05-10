import { CheckCircle2, FileText, GripVertical, HelpCircle, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Lesson } from "@/types";

type LessonCardProps = {
  lesson: Lesson;
  sortable?: boolean;
};

export function LessonCard({ lesson, sortable }: LessonCardProps) {
  const Icon = lesson.type === "video" ? PlayCircle : lesson.type === "quiz" ? HelpCircle : FileText;

  return (
    <Card className="shadow-none">
      <CardContent className="flex items-center gap-3 p-4">
        {sortable ? <GripVertical className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" /> : null}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{lesson.title}</p>
          <p className="text-xs text-muted-foreground">{lesson.duration}</p>
        </div>
        {lesson.isPreview ? <Badge variant="secondary">Preview</Badge> : null}
        {lesson.completed ? <CheckCircle2 className="h-5 w-5 text-accent" aria-label="Completed" /> : null}
      </CardContent>
    </Card>
  );
}
