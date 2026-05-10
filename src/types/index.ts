export type UserRole = "student" | "instructor" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  headline?: string;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export type AuthResponse = {
  user: User;
  tokens: AuthTokens;
};

export type InstructorSummary = {
  id: string;
  name: string;
  title: string;
  avatarUrl: string;
  rating: number;
  students: number;
};

export type LessonType = "video" | "article" | "quiz";

export type Lesson = {
  id: string;
  title: string;
  duration: string;
  type: LessonType;
  isPreview?: boolean;
  completed?: boolean;
};

export type CourseModule = {
  id: string;
  title: string;
  duration: string;
  lessons: Lesson[];
};

export type Course = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  lessonsCount: number;
  students: number;
  rating: number;
  reviews: number;
  price: number;
  isFree: boolean;
  thumbnail: string;
  cover: string;
  instructor: InstructorSummary;
  tags: string[];
  outcomes: string[];
  modules: CourseModule[];
  progress?: number;
  published?: boolean;
};

export type DashboardStat = {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral";
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type Quiz = {
  id: string;
  courseSlug: string;
  title: string;
  timeLimitMinutes: number;
  passingScore: number;
  questions: QuizQuestion[];
};

export type ActivityItem = {
  id: string;
  title: string;
  subtitle: string;
  time: string;
};
