import { Menu, Moon, Search, Sun } from "lucide-react";
import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { DashboardSidebar } from "@/components/navigation/dashboard-sidebar";
import { NotificationCenter } from "@/components/navigation/notification-center";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useThemeStore } from "@/store/theme-store";

const titleByPath: Record<string, string> = {
  "/student": "Student Dashboard",
  "/profile": "Profile & Settings",
  "/instructor": "Instructor Dashboard",
  "/instructor/courses": "Course Studio",
  "/instructor/quizzes": "Quiz Studio",
  "/admin": "Admin Console",
};

export function DashboardLayout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useThemeStore();
  const title = titleByPath[pathname] ?? "Learning Workspace";

  return (
    <div className="min-h-svh bg-muted/25">
      <div className="fixed inset-y-0 left-0 z-30 hidden w-72 lg:block">
        <DashboardSidebar />
      </div>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open workspace menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </DialogTrigger>
              <DialogContent className="left-0 top-0 h-svh max-w-80 translate-x-0 translate-y-0 rounded-none p-0">
                <DashboardSidebar onNavigate={() => setOpen(false)} />
              </DialogContent>
            </Dialog>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase text-primary">Workspace</p>
              <h1 className="truncate text-lg font-bold sm:text-xl">{title}</h1>
            </div>
            <div className="hidden w-full max-w-xs items-center gap-2 rounded-lg border border-border bg-card px-3 sm:flex">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input className="h-9 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0" placeholder="Search lessons, courses..." />
            </div>
            <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle dark mode">
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <NotificationCenter />
          </div>
        </header>
        <main className="px-4 py-6 sm:px-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
