import { useQuery } from "@tanstack/react-query";
import { courseService } from "@/services/course.service";

export function useCourses(search?: string, category?: string, level?: string) {
  return useQuery({
    queryKey: ["courses", search, category, level],
    queryFn: () => courseService.getCourses({ search, category, level }),
  });
}

export function useCourse(slug: string | undefined) {
  return useQuery({
    queryKey: ["course", slug],
    queryFn: () => courseService.getCourseBySlug(slug ?? ""),
    enabled: Boolean(slug),
  });
}

export function useQuiz(courseSlug: string | undefined) {
  return useQuery({
    queryKey: ["quiz", courseSlug],
    queryFn: () => courseService.getQuiz(courseSlug ?? ""),
    enabled: Boolean(courseSlug),
  });
}
