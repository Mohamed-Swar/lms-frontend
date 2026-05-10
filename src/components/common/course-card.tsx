import { motion } from "framer-motion";
import { BookOpen, Clock3, PlayCircle, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Rating } from "@/components/common/rating";
import type { Course } from "@/types";
import { formatCurrency, formatNumber } from "@/utils/format";

type CourseCardProps = {
  course: Course;
  showProgress?: boolean;
};

export function CourseCard({ course, showProgress }: CourseCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="h-full"
    >
      {/* h-full on Card and flex flex-col on CardContent so every card
          stretches to the same row height and the CTA stays at the bottom */}
      <Card className="group flex h-full flex-col overflow-hidden">
        {/* ── Thumbnail ── */}
        <Link to={`/courses/${course.slug}`} aria-label={`View ${course.title}`} className="block flex-none">
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            {/* Top badges */}
            <div className="absolute left-3 top-3 flex flex-wrap gap-2">
              <Badge variant={course.isFree ? "accent" : "default"}>
                {course.isFree ? "Free" : formatCurrency(course.price)}
              </Badge>
              <Badge variant="outline" className="border-white/30 bg-black/30 text-white backdrop-blur">
                {course.level}
              </Badge>
            </div>
            {/* Bottom overlay */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
              <div className="flex items-center gap-2 text-sm">
                <PlayCircle className="h-4 w-4" />
                {course.lessonsCount} lessons
              </div>
              <Rating value={course.rating} className="text-white" />
            </div>
          </div>
        </Link>

        {/* ── Body — flex-col so button can be pushed to bottom ── */}
        <CardContent className="flex flex-1 flex-col p-5">

          {/* Category + Title + Description — grows to fill space */}
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              {course.category}
            </p>
            <Link to={`/courses/${course.slug}`} className="mt-2 block">
              <h3 className="line-clamp-2 text-base font-bold leading-snug group-hover:text-primary">
                {course.title}
              </h3>
            </Link>
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
              {course.description}
            </p>
          </div>

          {/* Instructor row */}
          <div className="mt-4 flex items-center gap-3">
            <img
              src={course.instructor.avatarUrl}
              alt={course.instructor.name}
              className="h-8 w-8 flex-none rounded-full object-cover ring-2 ring-border"
              loading="lazy"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{course.instructor.name}</p>
              <p className="truncate text-xs text-muted-foreground">{course.instructor.title}</p>
            </div>
          </div>

          {/* Meta row */}
          <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Clock3 className="h-3.5 w-3.5 shrink-0 text-primary/70" />
              {course.duration}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 shrink-0 text-primary/70" />
              {formatNumber(course.students)}
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-primary/70" />
              {course.modules.length} modules
            </span>
          </div>

          {/* Optional progress bar */}
          {showProgress ? (
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span>Progress</span>
                <span>{course.progress ?? 0}%</span>
              </div>
              <Progress value={course.progress ?? 0} />
            </div>
          ) : null}

          {/* ── CTA — mt-auto pins it to the bottom regardless of card height ── */}
          <Button asChild className="mt-5 w-full rounded-lg">
            <Link to={`/courses/${course.slug}`}>View course</Link>
          </Button>
        </CardContent>
      </Card>
    </motion.article>
  );
}
