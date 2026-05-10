import { Filter, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { CourseCard } from "@/components/common/course-card";
import { EmptyState } from "@/components/common/empty-state";
import { PageLoader } from "@/components/common/page-loader";
import { Pagination } from "@/components/common/pagination";
import { SectionHeader } from "@/components/common/section-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { categories } from "@/data/mock";
import { useCourses } from "@/hooks/use-courses";

const pageSize = 6;
const levels = ["All", "Beginner", "Intermediate", "Advanced"];

function CoursesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");
  const [page, setPage] = useState(1);
  const { data: rawCourseData, isLoading } = useCourses(search, category, level);
  const courseData = Array.isArray(rawCourseData) ? rawCourseData : [];

  const totalPages = Math.max(1, Math.ceil(courseData.length / pageSize));
  const visibleCourses = useMemo(
    () => courseData.slice((page - 1) * pageSize, page * pageSize),
    [courseData, page],
  );

  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <section className="container py-10">
      <SectionHeader
        eyebrow="Course catalog"
        title="Browse courses built for career momentum"
        description="Search, filter, compare ratings, inspect instructors, and enroll from a responsive catalog."
      />
      <Card className="mt-8">
        <CardContent className="grid gap-4 p-4 md:grid-cols-[1fr_220px_220px]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search courses, skills, instructors..."
              className="pl-9"
            />
          </div>
          <Select value={category} onValueChange={(value) => {
            setCategory(value);
            setPage(1);
          }}>
            <SelectTrigger aria-label="Filter by category">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All categories</SelectItem>
              {categories.map((item) => (
                <SelectItem key={item.name} value={item.name}>{item.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={level} onValueChange={(value) => {
            setLevel(value);
            setPage(1);
          }}>
            <SelectTrigger aria-label="Filter by level">
              <SelectValue placeholder="Level" />
            </SelectTrigger>
            <SelectContent>
              {levels.map((item) => (
                <SelectItem key={item} value={item}>{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>
      <div className="mt-6 flex flex-wrap gap-2">
        <Badge variant="outline">
          <Filter className="mr-1 h-3.5 w-3.5" />
          {courseData.length} results
        </Badge>
        {category !== "All" ? <Badge variant="secondary">{category}</Badge> : null}
        {level !== "All" ? <Badge variant="accent">{level}</Badge> : null}
      </div>
      {visibleCourses.length > 0 ? (
        <>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visibleCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          <div className="mt-10">
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        </>
      ) : (
        <div className="mt-8">
          <EmptyState
            icon={Search}
            title="No courses found"
            description="Try a different keyword, category, or difficulty level."
          />
        </div>
      )}
    </section>
  );
}

export default CoursesPage;
