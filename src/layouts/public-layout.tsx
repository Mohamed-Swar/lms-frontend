import { ArrowRight, BriefcaseBusiness, Code2, Mail } from "lucide-react";
import { Link, Outlet } from "react-router-dom";
import { BrandMark } from "@/components/navigation/brand-mark";
import { Navbar } from "@/components/navigation/navbar";
import { Button } from "@/components/ui/button";

export function PublicLayout() {
  return (
    <div className="min-h-svh bg-background">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <footer className="border-t border-border bg-card/60">
        <div className="container grid gap-8 py-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <BrandMark />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              A premium frontend LMS foundation for courses, quizzes, dashboards, enrollments, and role-based education workflows.
            </p>
            <div className="mt-5 flex gap-2">
              <Button variant="outline" size="icon" aria-label="LinkedIn">
                <BriefcaseBusiness className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" aria-label="GitHub">
                <Code2 className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" aria-label="Email">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>
          {["Platform", "Academy", "Company"].map((group) => (
            <div key={group}>
              <h3 className="font-semibold">{group}</h3>
              <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
                <Link to="/courses" className="hover:text-foreground">Courses</Link>
                <Link to="/register" className="hover:text-foreground">Become an instructor</Link>
                <Link to="/login" className="hover:text-foreground">Student portal</Link>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-border py-4">
          <div className="container flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Learning Management System. All rights reserved.</p>
            <Button variant="ghost" asChild>
              <Link to="/register">
                Build your academy
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
