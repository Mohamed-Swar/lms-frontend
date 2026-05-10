import { DndContext, type DragEndEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, arrayMove, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Eye, GripVertical, Pencil, Plus, Trash2, UploadCloud } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { LessonCard } from "@/components/common/lesson-card";
import { SectionHeader } from "@/components/common/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { courses } from "@/data/mock";
import type { Lesson } from "@/types";
import { formatCurrency, formatNumber } from "@/utils/format";

function SortableLesson({ lesson }: { lesson: Lesson }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: lesson.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className={isDragging ? "opacity-60" : ""} {...attributes} {...listeners}>
      <LessonCard lesson={lesson} sortable />
    </div>
  );
}

function CourseManagementPage() {
  const [managedCourses, setManagedCourses] = useState(courses);
  const [lessons, setLessons] = useState(courses[0].modules[0].lessons);
  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setLessons((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
      toast.success("Lesson order updated");
    }
  };

  const deleteCourse = (courseId: string) => {
    setManagedCourses((items) => items.filter((course) => course.id !== courseId));
    toast.success("Course removed from studio");
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Course studio"
        description="Create, edit, publish, upload materials, and reorder lessons with production-style controls."
        action={
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4" />
                New course
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create course</DialogTitle>
                <DialogDescription>Draft the course metadata before connecting file uploads and API persistence.</DialogDescription>
              </DialogHeader>
              <div className="mt-5 grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="course-title">Title</Label>
                  <Input id="course-title" placeholder="Course title" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="course-category">Category</Label>
                  <Input id="course-category" placeholder="Web Development" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="course-description">Description</Label>
                  <Textarea id="course-description" placeholder="Describe the learner outcome..." />
                </div>
                <Button onClick={() => toast.success("Draft course created")}>Create draft</Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>Courses</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Students</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {managedCourses.map((course) => (
                <TableRow key={course.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img src={course.thumbnail} alt={course.title} className="h-12 w-16 rounded-lg object-cover" />
                      <div>
                        <p className="font-semibold">{course.title}</p>
                        <p className="text-xs text-muted-foreground">{course.lessonsCount} lessons</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell><Badge variant={course.published ? "accent" : "warning"}>{course.published ? "Published" : "Draft"}</Badge></TableCell>
                  <TableCell>{formatNumber(course.students)}</TableCell>
                  <TableCell>{formatCurrency(course.isFree ? 0 : course.price * Math.round(course.students * 0.08))}</TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="icon" aria-label="Preview course"><Eye className="h-4 w-4" /></Button>
                      <Button variant="outline" size="icon" aria-label="Edit course"><Pencil className="h-4 w-4" /></Button>
                      <Button variant="outline" size="icon" aria-label="Delete course" onClick={() => deleteCourse(course.id)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <section className="grid gap-5 xl:grid-cols-[1fr_380px]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GripVertical className="h-5 w-5 text-primary" />
              Drag-and-drop lesson ordering
            </CardTitle>
          </CardHeader>
          <CardContent>
            <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
              <SortableContext items={lessons.map((lesson) => lesson.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-3">
                  {lessons.map((lesson) => (
                    <SortableLesson key={lesson.id} lesson={lesson} />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </CardContent>
        </Card>
        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>Publish flow</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {["Course metadata complete", "All lessons uploaded", "Quiz passing score configured", "Preview approved"].map((item, index) => (
                <div key={item} className="flex items-center justify-between rounded-lg border border-border p-3">
                  <span className="text-sm font-medium">{item}</span>
                  <Switch defaultChecked={index < 2} />
                </div>
              ))}
              <Button className="w-full">Publish course</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Lesson materials</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex min-h-40 flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/50 p-6 text-center">
                <UploadCloud className="h-10 w-10 text-primary" />
                <p className="mt-3 text-sm font-semibold">Upload videos, PDFs, subtitles, or worksheets</p>
                <p className="mt-1 text-xs text-muted-foreground">Ready to wire to multipart ASP.NET endpoints.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

export default CourseManagementPage;
