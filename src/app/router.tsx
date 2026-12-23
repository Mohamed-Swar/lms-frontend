import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { PageLoader } from "@/components/common/page-loader";
import { DashboardLayout } from "@/layouts/dashboard-layout";
import { PublicLayout } from "@/layouts/public-layout";
import { useAuthStore } from "@/store/auth-store";
import type { UserRole } from "@/types";

const LandingPage = lazy(() => import("@/pages/public/landing-page"));
const LoginPage = lazy(() => import("@/pages/auth/login-page"));
const RegisterPage = lazy(() => import("@/pages/auth/register-page"));
const StudentDashboardPage = lazy(() => import("@/pages/student/student-dashboard-page"));
const CoursesPage = lazy(() => import("@/pages/student/courses-page"));
const CourseDetailsPage = lazy(() => import("@/pages/student/course-details-page"));
const LearningPage = lazy(() => import("@/pages/student/learning-page"));
const QuizPage = lazy(() => import("@/pages/student/quiz-page"));
const ProfilePage = lazy(() => import("@/pages/student/profile-page"));
const InstructorDashboardPage = lazy(() => import("@/pages/instructor/instructor-dashboard-page"));
const CourseManagementPage = lazy(() => import("@/pages/instructor/course-management-page"));
const QuizManagementPage = lazy(() => import("@/pages/instructor/quiz-management-page"));
const AdminDashboardPage = lazy(() => import("@/pages/admin/admin-dashboard-page"));
const NotFoundPage = lazy(() => import("@/pages/public/not-found-page"));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}

function ProtectedRoute({ roles }: { roles?: UserRole[] }) {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (roles && (!user || !roles.includes(user.role))) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export function AppRouter() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/courses/:slug" element={<CourseDetailsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          <Route element={<ProtectedRoute roles={["student", "instructor", "admin"]} />}>
            <Route element={<DashboardLayout />}>
              <Route path="/profile" element={<ProfilePage />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute roles={["student"]} />}>
            <Route element={<DashboardLayout />}>
              <Route path="/student" element={<StudentDashboardPage />} />
              <Route path="/learn/:slug" element={<LearningPage />} />
              <Route path="/quiz/:courseSlug" element={<QuizPage />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute roles={["instructor"]} />}>
            <Route element={<DashboardLayout />}>
              <Route path="/instructor" element={<InstructorDashboardPage />} />
              <Route path="/instructor/courses" element={<CourseManagementPage />} />
              <Route path="/instructor/quizzes" element={<QuizManagementPage />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute roles={["admin"]} />}>
            <Route element={<DashboardLayout />}>
              <Route path="/admin" element={<AdminDashboardPage />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
