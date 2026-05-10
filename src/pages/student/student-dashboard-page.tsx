import { ArrowRight, Bell, BookOpen, Clock3, PlayCircle, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { AnalyticsCard } from "@/components/common/analytics-card";
import { CourseCard } from "@/components/common/course-card";
import { PageTransition } from "@/components/common/page-transition";
import { QuizCard } from "@/components/common/quiz-card";
import { SectionHeader } from "@/components/common/section-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { courses, quiz, studentActivity, studentProgressSeries } from "@/data/mock";
import { useAuthStore } from "@/store/auth-store";

function StudentDashboardPage() {
  const user = useAuthStore((state) => state.user);
  const enrolledCourses = courses.slice(0, 3);

  return (
    <PageTransition>
      <div className="space-y-6">
        <section className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
          <Card className="overflow-hidden">
            <CardContent className="grid gap-6 p-6 md:grid-cols-[1fr_260px] md:items-center">
              <div>
                <p className="text-sm font-semibold uppercase text-primary">Welcome back</p>
                <h2 className="mt-2 text-3xl font-bold">Keep your learning streak alive, {user?.name.split(" ")[0] ?? "learner"}.</h2>
                <p className="mt-3 max-w-xl text-muted-foreground">
                  You are 68% through your main track. Finish the API integration module to unlock the final capstone quiz.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button asChild>
                    <Link to="/learn/full-stack-react-aspnet">
                      Resume lesson
                      <PlayCircle className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link to="/courses">
                      Browse more courses
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="rounded-lg border border-border bg-muted/50 p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">Track progress</span>
                  <span className="text-2xl font-bold">68%</span>
                </div>
                <Progress value={68} className="mt-4" />
                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-card p-3">
                    <p className="text-muted-foreground">Quiz avg</p>
                    <p className="text-xl font-bold">91%</p>
                  </div>
                  <div className="rounded-lg bg-card p-3">
                    <p className="text-muted-foreground">Streak</p>
                    <p className="text-xl font-bold">9 days</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {["New quiz feedback is ready", "Instructor replied to your note", "Certificate path updated"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-lg bg-muted/60 p-3">
                  <Bell className="h-4 w-4 text-primary" />
                  <p className="text-sm font-medium">{item}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <AnalyticsCard label="Enrolled courses" value="8" change="+2 this month" trend="up" icon={BookOpen} />
          <AnalyticsCard label="Lessons watched" value="126" change="+14 this week" trend="up" icon={PlayCircle} />
          <AnalyticsCard label="Quiz score" value="91%" change="+5.4%" trend="up" icon={Trophy} />
          <AnalyticsCard label="Watch time" value="42h" change="Steady" trend="neutral" icon={Clock3} />
        </section>

        <section className="grid gap-5 xl:grid-cols-[1fr_360px]">
          <Card>
            <CardHeader>
              <CardTitle>Learning analytics</CardTitle>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={studentProgressSeries}>
                  <defs>
                    <linearGradient id="progressFill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                  <Area type="monotone" dataKey="progress" stroke="hsl(var(--primary))" fill="url(#progressFill)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Quiz performance</CardTitle>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={studentProgressSeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                  <Line type="monotone" dataKey="quiz" stroke="hsl(var(--accent))" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </section>

        <section>
          <SectionHeader title="Enrolled courses" action={<Button variant="outline" asChild><Link to="/courses">View catalog</Link></Button>} />
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {enrolledCourses.map((course) => (
              <CourseCard key={course.id} course={course} showProgress />
            ))}
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[1fr_360px]">
          <Card>
            <CardHeader>
              <CardTitle>Recently watched</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {studentActivity.map((item) => (
                <div key={item.id} className="flex items-center gap-3 rounded-lg border border-border p-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <PlayCircle className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{item.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{item.subtitle}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{item.time}</span>
                </div>
              ))}
            </CardContent>
          </Card>
          <div className="space-y-5">
            <QuizCard quiz={quiz} />
            <Card>
              <CardContent className="flex items-center gap-3 p-5">
                <Avatar>
                  <AvatarImage src={courses[0].instructor.avatarUrl} alt={courses[0].instructor.name} />
                  <AvatarFallback>DF</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold">Instructor office hour</p>
                  <p className="text-xs text-muted-foreground">Tomorrow, 4:00 PM</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

export default StudentDashboardPage;
