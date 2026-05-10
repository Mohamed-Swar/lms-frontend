import { BookOpen, DollarSign, TrendingUp, Users } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AnalyticsCard } from "@/components/common/analytics-card";
import { PageTransition } from "@/components/common/page-transition";
import { SectionHeader } from "@/components/common/section-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { courses, instructorActivity, revenueSeries } from "@/data/mock";
import { formatCurrency, formatNumber } from "@/utils/format";

function InstructorDashboardPage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <SectionHeader
          title="Creator performance"
          description="Track revenue, enrollments, course health, quiz outcomes, and recent student activity from one instructor workspace."
          action={<Button>Publish update</Button>}
        />
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <AnalyticsCard label="Revenue" value={formatCurrency(42100)} change="+18.6% vs last month" trend="up" icon={DollarSign} />
          <AnalyticsCard label="Students" value={formatNumber(2140)} change="+260 this month" trend="up" icon={Users} />
          <AnalyticsCard label="Courses" value="12" change="3 drafts" trend="neutral" icon={BookOpen} />
          <AnalyticsCard label="Conversion" value="8.4%" change="+1.2%" trend="up" icon={TrendingUp} />
        </section>

        <section className="grid gap-5 xl:grid-cols-[1fr_380px]">
          <Card>
            <CardHeader>
              <CardTitle>Revenue analytics</CardTitle>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueSeries}>
                  <defs>
                    <linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                  <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" fill="url(#revenueFill)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Enrollment growth</CardTitle>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueSeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                  <Bar dataKey="students" fill="hsl(var(--accent))" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-5 xl:grid-cols-[1fr_380px]">
          <Card>
            <CardHeader>
              <CardTitle>Course health</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {courses.slice(0, 4).map((course) => (
                <div key={course.id} className="rounded-lg border border-border p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <img src={course.thumbnail} alt={course.title} className="h-14 w-20 rounded-lg object-cover" />
                      <div>
                        <p className="font-semibold">{course.title}</p>
                        <p className="text-sm text-muted-foreground">{formatNumber(course.students)} students</p>
                      </div>
                    </div>
                    <Badge variant={course.published ? "accent" : "warning"}>{course.published ? "Published" : "Draft"}</Badge>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <Progress value={course.progress ?? 0} />
                    <span className="w-10 text-right text-sm font-semibold">{course.progress}%</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Recent activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {instructorActivity.map((item) => (
                <div key={item.id} className="rounded-lg bg-muted/60 p-4">
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.subtitle}</p>
                  <p className="mt-2 text-xs font-semibold text-primary">{item.time}</p>
                </div>
              ))}
              <div className="rounded-lg border border-border p-4">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={courses[0].instructor.avatarUrl} alt={courses[0].instructor.name} />
                    <AvatarFallback>DF</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold">Office hour room</p>
                    <p className="text-xs text-muted-foreground">42 students registered</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </PageTransition>
  );
}

export default InstructorDashboardPage;
