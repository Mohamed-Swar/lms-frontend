import type { ActivityItem, Course, Quiz, User } from "@/types";

export const mockUsers: User[] = [
  {
    id: "u-student",
    name: "Maya Carter",
    email: "student@lms.dev",
    role: "student",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80",
    headline: "Product designer learning AI-enabled education workflows",
  },
  {
    id: "u-instructor",
    name: "Daniel Frost",
    email: "instructor@lms.dev",
    role: "instructor",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
    headline: "Principal engineer and course creator",
  },
  {
    id: "u-admin",
    name: "Nora Hayes",
    email: "admin@lms.dev",
    role: "admin",
    avatarUrl: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=240&q=80",
    headline: "Platform operations lead",
  },
];

const daniel = {
  id: "i-1",
  name: "Daniel Frost",
  title: "Principal Frontend Architect",
  avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
  rating: 4.9,
  students: 48200,
};

const priya = {
  id: "i-2",
  name: "Priya Shah",
  title: "Learning Data Scientist",
  avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=240&q=80",
  rating: 4.8,
  students: 31750,
};

const marcus = {
  id: "i-3",
  name: "Marcus Lee",
  title: "Cloud Systems Instructor",
  avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=240&q=80",
  rating: 4.7,
  students: 28640,
};

export const courses: Course[] = [
  {
    id: "c-1",
    slug: "full-stack-react-aspnet",
    title: "Full-Stack React and ASP.NET Core Mastery",
    description:
      "Build enterprise-grade learning products with React, TypeScript, REST APIs, JWT auth, and production deployment workflows.",
    category: "Web Development",
    level: "Advanced",
    duration: "22h 40m",
    lessonsCount: 54,
    students: 18520,
    rating: 4.9,
    reviews: 3920,
    price: 129,
    isFree: false,
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
    cover: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80",
    instructor: daniel,
    tags: ["React", "ASP.NET Core", "JWT", "Architecture"],
    outcomes: [
      "Model REST contracts with type-safe service layers",
      "Implement secure JWT authentication and refresh token flows",
      "Ship responsive dashboards with reusable UI primitives",
      "Structure a frontend for long-term maintainability",
    ],
    progress: 68,
    published: true,
    modules: [
      {
        id: "m-1",
        title: "Platform Foundations",
        duration: "3h 10m",
        lessons: [
          { id: "l-1", title: "Architecture map and product tour", duration: "12m", type: "video", completed: true, isPreview: true },
          { id: "l-2", title: "API contracts and DTO planning", duration: "28m", type: "video", completed: true },
          { id: "l-3", title: "Frontend environment setup", duration: "34m", type: "article", completed: true },
          { id: "l-4", title: "Foundation checkpoint", duration: "15m", type: "quiz" },
        ],
      },
      {
        id: "m-2",
        title: "Authentication and Roles",
        duration: "4h 20m",
        lessons: [
          { id: "l-5", title: "JWT login and registration", duration: "42m", type: "video", completed: true },
          { id: "l-6", title: "Refresh token interceptors", duration: "36m", type: "video", completed: true },
          { id: "l-7", title: "Protected route design", duration: "26m", type: "article", completed: false },
        ],
      },
      {
        id: "m-3",
        title: "Learning Experience",
        duration: "6h 30m",
        lessons: [
          { id: "l-8", title: "Video player shell", duration: "38m", type: "video", completed: false },
          { id: "l-9", title: "Lesson progress sync", duration: "44m", type: "video", completed: false },
          { id: "l-10", title: "Quiz and results UX", duration: "39m", type: "quiz", completed: false },
        ],
      },
    ],
  },
  {
    id: "c-2",
    slug: "ai-learning-analytics",
    title: "AI Learning Analytics for Product Teams",
    description:
      "Turn learner activity, quiz behavior, cohorts, and retention signals into dashboards that help teams improve education outcomes.",
    category: "Data & AI",
    level: "Intermediate",
    duration: "15h 15m",
    lessonsCount: 38,
    students: 12640,
    rating: 4.8,
    reviews: 2130,
    price: 99,
    isFree: false,
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    cover: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
    instructor: priya,
    tags: ["Analytics", "AI", "Retention", "Dashboards"],
    outcomes: [
      "Define cohort health metrics",
      "Build data-rich progress cards",
      "Design analytics dashboards for instructors",
      "Translate quiz results into learner interventions",
    ],
    progress: 42,
    published: true,
    modules: [
      {
        id: "m-4",
        title: "Learning Data Strategy",
        duration: "2h 55m",
        lessons: [
          { id: "l-11", title: "What product teams should measure", duration: "22m", type: "video", completed: true, isPreview: true },
          { id: "l-12", title: "Retention and engagement modeling", duration: "35m", type: "video", completed: false },
          { id: "l-13", title: "Analytics glossary", duration: "18m", type: "article", completed: false },
        ],
      },
      {
        id: "m-5",
        title: "Dashboards and Insights",
        duration: "4h 05m",
        lessons: [
          { id: "l-14", title: "Instructor revenue charts", duration: "41m", type: "video", completed: false },
          { id: "l-15", title: "Quiz risk signals", duration: "32m", type: "quiz", completed: false },
        ],
      },
    ],
  },
  {
    id: "c-3",
    slug: "cloud-devops-for-instructors",
    title: "Cloud DevOps for Instructors",
    description:
      "Package, publish, and monitor professional course platforms with cloud-ready pipelines and resilient frontend delivery.",
    category: "Cloud",
    level: "Intermediate",
    duration: "18h 30m",
    lessonsCount: 44,
    students: 9420,
    rating: 4.7,
    reviews: 1544,
    price: 0,
    isFree: true,
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
    cover: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    instructor: marcus,
    tags: ["DevOps", "Cloud", "PWA", "Monitoring"],
    outcomes: [
      "Configure frontend build pipelines",
      "Create release checklists for learning products",
      "Set up monitoring-friendly UI patterns",
      "Prepare PWA-ready course experiences",
    ],
    progress: 18,
    published: true,
    modules: [
      {
        id: "m-6",
        title: "Delivery Fundamentals",
        duration: "3h 45m",
        lessons: [
          { id: "l-16", title: "Deployment-ready frontend apps", duration: "29m", type: "video", completed: true, isPreview: true },
          { id: "l-17", title: "Environment-aware services", duration: "33m", type: "article", completed: false },
          { id: "l-18", title: "Release confidence quiz", duration: "12m", type: "quiz", completed: false },
        ],
      },
    ],
  },
  {
    id: "c-4",
    slug: "instructional-design-systems",
    title: "Instructional Design Systems",
    description:
      "Design repeatable course structures, quizzes, assessments, and student journeys for polished online academies.",
    category: "Design",
    level: "Beginner",
    duration: "11h 05m",
    lessonsCount: 29,
    students: 22100,
    rating: 4.9,
    reviews: 4870,
    price: 79,
    isFree: false,
    thumbnail: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80",
    cover: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
    instructor: priya,
    tags: ["Course Design", "Quizzes", "Assessments", "UX"],
    outcomes: [
      "Plan lesson sequences learners can finish",
      "Write assessment-focused quiz questions",
      "Create consistent course management flows",
      "Design student progress experiences",
    ],
    progress: 84,
    published: true,
    modules: [
      {
        id: "m-7",
        title: "Designing Learning Paths",
        duration: "2h 20m",
        lessons: [
          { id: "l-19", title: "From audience to curriculum", duration: "26m", type: "video", completed: true, isPreview: true },
          { id: "l-20", title: "Cohort journey mapping", duration: "31m", type: "article", completed: true },
          { id: "l-21", title: "Learning path checkpoint", duration: "10m", type: "quiz", completed: false },
        ],
      },
    ],
  },
];

export const categories = [
  { name: "Web Development", courses: 128, accent: "bg-primary/10 text-primary" },
  { name: "Data & AI", courses: 96, accent: "bg-secondary/10 text-secondary" },
  { name: "Design", courses: 74, accent: "bg-accent/10 text-accent" },
  { name: "Business", courses: 86, accent: "bg-amber-500/10 text-amber-600 dark:text-amber-300" },
  { name: "Cloud", courses: 52, accent: "bg-rose-500/10 text-rose-600 dark:text-rose-300" },
  { name: "Marketing", courses: 49, accent: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-300" },
];

export const testimonials = [
  {
    name: "Elena Morris",
    title: "Head of Learning Ops",
    quote:
      "The dashboards feel like they were designed by people who understand how modern course teams work every day.",
    avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=240&q=80",
  },
  {
    name: "Sam Rivera",
    title: "Frontend Lead",
    quote:
      "Our instructors can publish polished material faster, and students finally have a learning workspace they enjoy using.",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80",
  },
  {
    name: "Aisha Khan",
    title: "Course Creator",
    quote:
      "The course and quiz management flows make premium online education feel approachable without losing depth.",
    avatarUrl: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=240&q=80",
  },
];

export const studentActivity: ActivityItem[] = [
  { id: "a-1", title: "Completed JWT refresh interceptors", subtitle: "Full-Stack React and ASP.NET Core Mastery", time: "16 min ago" },
  { id: "a-2", title: "Scored 88% on Analytics glossary", subtitle: "AI Learning Analytics", time: "2h ago" },
  { id: "a-3", title: "Downloaded lesson worksheet", subtitle: "Instructional Design Systems", time: "Yesterday" },
];

export const instructorActivity: ActivityItem[] = [
  { id: "ia-1", title: "24 new enrollments", subtitle: "Full-Stack React and ASP.NET Core Mastery", time: "Today" },
  { id: "ia-2", title: "Quiz pass rate increased to 82%", subtitle: "Authentication and Roles", time: "Yesterday" },
  { id: "ia-3", title: "Course update approved", subtitle: "Learning Experience module", time: "Mar 4" },
];

export const studentProgressSeries = [
  { week: "Mon", progress: 42, quiz: 78 },
  { week: "Tue", progress: 48, quiz: 81 },
  { week: "Wed", progress: 55, quiz: 84 },
  { week: "Thu", progress: 63, quiz: 86 },
  { week: "Fri", progress: 70, quiz: 89 },
  { week: "Sat", progress: 76, quiz: 91 },
  { week: "Sun", progress: 82, quiz: 93 },
];

export const revenueSeries = [
  { month: "Jan", revenue: 18200, students: 940 },
  { month: "Feb", revenue: 21400, students: 1120 },
  { month: "Mar", revenue: 23950, students: 1380 },
  { month: "Apr", revenue: 31200, students: 1620 },
  { month: "May", revenue: 35600, students: 1880 },
  { month: "Jun", revenue: 42100, students: 2140 },
];

export const platformSeries = [
  { name: "Students", value: 68400 },
  { name: "Instructors", value: 1240 },
  { name: "Courses", value: 820 },
  { name: "Certificates", value: 29100 },
];

export const quiz: Quiz = {
  id: "q-1",
  courseSlug: "full-stack-react-aspnet",
  title: "Authentication and API Integration",
  timeLimitMinutes: 12,
  passingScore: 75,
  questions: [
    {
      id: "q-1-1",
      prompt: "Where should a frontend attach a JWT access token for authenticated API requests?",
      options: ["Request body", "Authorization header", "Query string", "Local CSS variable"],
      correctIndex: 1,
      explanation: "Bearer tokens are normally sent in the Authorization header so APIs can validate the caller.",
    },
    {
      id: "q-1-2",
      prompt: "What is the purpose of an Axios response interceptor in a JWT refresh flow?",
      options: [
        "Render charts faster",
        "Retry failed 401 requests after refreshing tokens",
        "Minify source code",
        "Replace server validation",
      ],
      correctIndex: 1,
      explanation: "The interceptor can refresh credentials and replay the original request when the token expires.",
    },
    {
      id: "q-1-3",
      prompt: "Which frontend pattern keeps instructor pages hidden from student accounts?",
      options: ["Role-based protected routes", "Image lazy loading", "CSS reset files", "Chart tooltips"],
      correctIndex: 0,
      explanation: "Protected routes can check the authenticated user's role before rendering privileged screens.",
    },
  ],
};
