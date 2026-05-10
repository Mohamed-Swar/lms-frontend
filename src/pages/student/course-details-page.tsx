import { Check, Clock3, FileQuestion, PlayCircle, ShieldCheck, Star, Users } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { PageLoader } from "@/components/common/page-loader";
import { Rating } from "@/components/common/rating";
import { useCourse } from "@/hooks/use-courses";
import { courseService } from "@/services/course.service";
import { useAuthStore } from "@/store/auth-store";
import { formatCurrency, formatNumber } from "@/utils/format";

function CourseDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { data: course, isLoading } = useCourse(slug);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (isLoading || !course) {
    return <PageLoader />;
  }

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    await courseService.enroll(course.id);
    toast.success("Enrollment confirmed", { description: "The course is now visible in your student dashboard." });
  };

  return (
    <div>
      <section className="relative overflow-hidden">
        <img src={course.cover} alt={course.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-indigo-950/70 to-cyan-900/45" />
        <div className="container relative grid gap-8 py-16 text-white lg:grid-cols-[1fr_380px] lg:items-end">
          <div>
            <div className="mb-4 flex flex-wrap gap-2">
              <Badge variant="secondary">{course.category}</Badge>
              <Badge className="border-white/20 bg-white/10 text-white">{course.level}</Badge>
            </div>
            <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl">{course.title}</h1>
            <p className="mt-5 max-w-3xl text-lg text-white/78">{course.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-white/80">
              <Rating value={course.rating} reviews={course.reviews} className="text-white" />
              <span className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                {formatNumber(course.students)} students
              </span>
              <span className="flex items-center gap-2">
                <Clock3 className="h-4 w-4" />
                {course.duration}
              </span>
            </div>
          </div>
          <Card className="border-white/15 bg-white/10 text-white backdrop-blur-xl">
            <CardContent className="p-5">
              <div className="relative aspect-video overflow-hidden rounded-lg">
                <img src={course.thumbnail} alt={`${course.title} preview`} className="h-full w-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-primary">
                    <PlayCircle className="h-8 w-8" />
                  </div>
                </div>
              </div>
              <div className="mt-5 flex items-end justify-between">
                <div>
                  <p className="text-sm text-white/65">Course price</p>
                  <p className="text-3xl font-bold">{course.isFree ? "Free" : formatCurrency(course.price)}</p>
                </div>
                <Badge className="border-white/20 bg-white/10 text-white">Lifetime access</Badge>
              </div>
              <Button className="mt-5 w-full" onClick={handleEnroll}>
                Enroll now
              </Button>
              <Button asChild variant="glass" className="mt-3 w-full">
                <Link to={`/learn/${course.slug}`}>Open learning page</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="container grid gap-8 py-12 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold">What you will learn</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {course.outcomes.map((outcome) => (
                  <div key={outcome} className="flex gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <p className="text-sm text-muted-foreground">{outcome}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Curriculum</h2>
                  <p className="text-sm text-muted-foreground">{course.modules.length} modules, {course.lessonsCount} lessons</p>
                </div>
                <Badge variant="outline">
                  <FileQuestion className="mr-1 h-3.5 w-3.5" />
                  Quizzes included
                </Badge>
              </div>
              <Accordion type="multiple" className="mt-5">
                {course.modules.map((module) => (
                  <AccordionItem key={module.id} value={module.id} className="border-b border-border">
                    <AccordionTrigger>
                      <span>{module.title}</span>
                      <span className="mr-3 text-xs text-muted-foreground">{module.duration}</span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-4">
                      <div className="space-y-2">
                        {module.lessons.map((lesson) => (
                          <div key={lesson.id} className="flex items-center justify-between rounded-lg bg-muted/60 p-3">
                            <div className="flex items-center gap-3">
                              <PlayCircle className="h-4 w-4 text-primary" />
                              <span className="text-sm font-medium text-foreground">{lesson.title}</span>
                            </div>
                            <span className="text-xs">{lesson.duration}</span>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold">Reviews</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {["A polished and practical course.", "The API integration module was exactly what my team needed."].map((review) => (
                  <div key={review} className="rounded-lg border border-border p-4">
                    <div className="mb-2 flex text-amber-400">
                      {Array.from({ length: 5 }, (_, index) => (
                        <Star key={index} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">{review}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <aside className="space-y-5">
          <Card>
            <CardContent className="p-5">
              <h3 className="font-bold">Course progress</h3>
              <div className="mt-4 flex justify-between text-sm">
                <span>Current completion</span>
                <span className="font-semibold">{course.progress ?? 0}%</span>
              </div>
              <Progress value={course.progress ?? 0} className="mt-3" />
              <Separator className="my-5" />
              <div className="grid gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent" /> Certificate-ready curriculum</span>
                <span className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-primary" /> {course.duration} on-demand content</span>
                <span className="flex items-center gap-2"><Users className="h-4 w-4 text-secondary" /> {formatNumber(course.students)} enrolled</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <Avatar className="h-14 w-14">
                  <AvatarImage src={course.instructor.avatarUrl} alt={course.instructor.name} />
                  <AvatarFallback>{course.instructor.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold">{course.instructor.name}</p>
                  <p className="text-sm text-muted-foreground">{course.instructor.title}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Trusted by {formatNumber(course.instructor.students)} learners with an instructor rating of {course.instructor.rating}.
              </p>
            </CardContent>
          </Card>
        </aside>
      </section>
    </div>
  );
}

export default CourseDetailsPage;
