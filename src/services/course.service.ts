import { api, enableMockFallback } from "@/services/api";
import { courses, quiz } from "@/data/mock";
import type { Course, Quiz } from "@/types";

type CourseSearchParams = {
  search?: string;
  category?: string;
  level?: string;
};

async function requestWithFallback<T>(request: Promise<{ data: T }>, fallback: T) {
  // When mock fallback is enabled, skip the real API entirely.
  // Vite dev server returns index.html (200 OK) for unknown routes, which
  // would cause axios to resolve successfully with HTML instead of JSON.
  if (enableMockFallback) {
    await new Promise((resolve) => window.setTimeout(resolve, 350));
    return fallback;
  }

  try {
    return (await request).data;
  } catch (error) {
    throw error;
  }
}

export const courseService = {
  async getCourses(params: CourseSearchParams = {}) {
    const filtered = courses.filter((course) => {
      const matchesSearch = params.search
        ? `${course.title} ${course.description} ${course.tags.join(" ")}`
            .toLowerCase()
            .includes(params.search.toLowerCase())
        : true;
      const matchesCategory = params.category && params.category !== "All" ? course.category === params.category : true;
      const matchesLevel = params.level && params.level !== "All" ? course.level === params.level : true;

      return matchesSearch && matchesCategory && matchesLevel;
    });

    return requestWithFallback(api.get<Course[]>("/courses", { params }), filtered);
  },

  async getCourseBySlug(slug: string) {
    const fallback = courses.find((course) => course.slug === slug) ?? courses[0];
    return requestWithFallback(api.get<Course>(`/courses/${slug}`), fallback);
  },

  async enroll(courseId: string) {
    return requestWithFallback(api.post<{ enrolled: boolean }>(`/courses/${courseId}/enroll`), { enrolled: true });
  },

  async getQuiz(courseSlug: string) {
    return requestWithFallback(api.get<Quiz>(`/courses/${courseSlug}/quiz`), quiz);
  },
};
