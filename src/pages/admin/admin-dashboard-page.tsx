import { BadgeDollarSign, BookOpen, ShieldAlert, Users } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { AnalyticsCard } from "@/components/common/analytics-card";
import { SectionHeader } from "@/components/common/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { courses, platformSeries } from "@/data/mock";
import { formatCurrency, formatNumber } from "@/utils/format";

const colors = ["hsl(var(--primary))", "hsl(var(--secondary))", "hsl(var(--accent))", "hsl(var(--chart-4))"];

function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Platform command center"
        description="Monitor users, revenue, moderation status, course quality, and high-level LMS health."
        action={<Button>Export report</Button>}
      />
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <AnalyticsCard label="Users" value="68.4K" change="+12.3%" trend="up" icon={Users} />
        <AnalyticsCard label="Courses" value="820" change="+34 new" trend="up" icon={BookOpen} />
        <AnalyticsCard label="Revenue" value={formatCurrency(284000)} change="+21%" trend="up" icon={BadgeDollarSign} />
        <AnalyticsCard label="Moderation" value="18" change="Needs review" trend="neutral" icon={ShieldAlert} />
      </section>

      <section className="grid gap-5 xl:grid-cols-[420px_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>User analytics</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={platformSeries} dataKey="value" nameKey="name" innerRadius={70} outerRadius={110} paddingAngle={4}>
                  {platformSeries.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card id="catalog">
          <CardHeader>
            <CardTitle>Course moderation</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead>Instructor</TableHead>
                  <TableHead>Quality</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {courses.map((course) => (
                  <TableRow key={course.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img src={course.thumbnail} alt={course.title} className="h-12 w-16 rounded-lg object-cover" />
                        <div>
                          <p className="font-semibold">{course.title}</p>
                          <p className="text-xs text-muted-foreground">{formatNumber(course.students)} students</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{course.instructor.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Progress value={Math.round(course.rating * 20)} />
                        <span className="text-sm font-semibold">{course.rating}</span>
                      </div>
                    </TableCell>
                    <TableCell><Badge variant={course.published ? "accent" : "warning"}>{course.published ? "Live" : "Review"}</Badge></TableCell>
                    <TableCell className="text-right"><Button variant="outline" size="sm">Review</Button></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>

      <section id="users" className="grid gap-5 lg:grid-cols-3">
        {[
          ["Student activation", "78%", "New users completing first lesson within 7 days"],
          ["Instructor response", "92%", "Questions answered within the target window"],
          ["Payment success", "98%", "Successful checkout completion across paid enrollments"],
        ].map(([title, value, description]) => (
          <Card key={title}>
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{title}</p>
              <p className="mt-3 text-3xl font-bold">{value}</p>
              <p className="mt-2 text-sm text-muted-foreground">{description}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}

export default AdminDashboardPage;
