import { motion, useInView, useMotionValue, useSpring, animate } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BookOpen,
  Check,
  Globe2,
  Layers3,
  PlayCircle,
  Shield,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Zap,
  GraduationCap,
  Code2,
  BrainCircuit,
  Rocket,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CourseCard } from "@/components/common/course-card";
import { SectionHeader } from "@/components/common/section-header";
import { categories, courses, testimonials } from "@/data/mock";
import { fadeUp, fadeScale, slideLeft, slideRight, staggerContainer, staggerFast } from "@/animations/variants";
import { formatNumber } from "@/utils/format";

/* ─── Animated counter ─── */
function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (inView) animate(mv, value, { duration: 1.6, ease: "easeOut" });
  }, [inView, mv, value]);

  useEffect(() => {
    return spring.on("change", (v) => {
      if (ref.current) ref.current.textContent = Math.round(v).toLocaleString() + suffix;
    });
  }, [spring, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

const stats = [
  { label: "Active learners", rawValue: 68000, display: "68K+", suffix: "K+", num: 68, icon: Users, color: "text-violet-400" },
  { label: "Premium courses", rawValue: 820, display: "820+", suffix: "+", num: 820, icon: BookOpen, color: "text-cyan-400" },
  { label: "Completion lift", rawValue: 42, display: "42%", suffix: "%", num: 42, icon: TrendingUp, color: "text-emerald-400" },
  { label: "Countries", rawValue: 34, display: "34", suffix: "", num: 34, icon: Globe2, color: "text-amber-400" },
];

const pricing = [
  {
    name: "Student",
    price: "$19",
    period: "/mo",
    description: "For focused learners building practical skill portfolios.",
    features: ["Unlimited course access", "Certificates", "Quiz analytics", "Mobile learning"],
    icon: GraduationCap,
    gradient: "from-violet-500/20 to-cyan-500/20",
  },
  {
    name: "Instructor Pro",
    price: "$49",
    period: "/mo",
    description: "For creators publishing polished academies and cohorts.",
    features: ["Course studio", "Quiz builder", "Revenue analytics", "Student insights"],
    highlighted: true,
    icon: Code2,
    gradient: "from-violet-600/30 to-cyan-500/30",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For teams connecting LMS data to existing systems.",
    features: ["SSO-ready architecture", "Role governance", "API integration", "Priority rollout"],
    icon: Rocket,
    gradient: "from-cyan-500/20 to-emerald-500/20",
  },
];

const features = [
  { title: "Role-aware UX", text: "Students, instructors, and admins see workflows tailored to their permissions.", icon: Shield, span: "md:col-span-1" },
  { title: "Progress intelligence", text: "Completion, quiz score, watch history, and activity cards — all at a glance.", icon: BarChart3, span: "md:col-span-1" },
  { title: "Course operations", text: "Lesson ordering, publishing controls, materials upload, and quiz setup ready in the frontend.", icon: BadgeCheck, span: "md:col-span-1" },
  { title: "AI-powered insights", text: "Identify at-risk learners and surface intervention opportunities before they drop off.", icon: BrainCircuit, span: "md:col-span-2" },
  { title: "Real-time sync", text: "Progress updates propagate instantly across all your devices.", icon: Zap, span: "md:col-span-1" },
];

const categoryIcons: Record<string, React.ElementType> = {
  "Web Development": Code2,
  "Data & AI": BrainCircuit,
  "Design": Sparkles,
  "Business": TrendingUp,
  "Cloud": Globe2,
  "Marketing": Zap,
};

/* ─── Section wrapper with scroll reveal ─── */
function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={staggerContainer}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function LandingPage() {
  return (
    <div className="overflow-hidden">

      {/* ══════════════════════════ HERO ══════════════════════════ */}
      <section className="relative min-h-[calc(100svh-4.5rem)] overflow-hidden">
        {/* Background image */}
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=85"
          alt="Students collaborating"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-indigo-950/80 to-cyan-900/50" />

        {/* Animated orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="animate-orb-float-1 absolute -top-32 -left-32 h-[600px] w-[600px] rounded-full bg-violet-600/20 blur-[120px]" />
          <div className="animate-orb-float-2 absolute -bottom-40 right-0 h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[100px]" />
          <div className="animate-orb-float-3 absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/15 blur-[80px]" />
        </div>

        {/* Floating grid lines */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="container relative flex min-h-[calc(100svh-4.5rem)] items-center py-16">
          <motion.div
            className="max-w-4xl text-white"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {/* Badge */}
            <motion.div
              variants={fadeUp}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md"
            >
              <span className="animate-pulse-glow flex h-2 w-2 rounded-full bg-emerald-400" />
              <Sparkles className="h-4 w-4 text-cyan-300" />
              Frontend-only LMS ready for ASP.NET Core APIs
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              className="max-w-3xl text-balance text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-[5.5rem]"
            >
              The Learning
              <span className="block gradient-text">Management System</span>
              that{" "}
              <span className="relative inline-block">
                <span className="relative z-10">scales.</span>
                <span className="absolute bottom-2 left-0 h-3 w-full rounded-full bg-primary/30 blur-sm" />
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg text-white/75 sm:text-xl leading-relaxed">
              A polished EdTech SaaS experience for course discovery, instructor studios, lesson playback, quizzes, progress, enrollments, payments, and analytics.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="rounded-full shadow-lg shadow-primary/30 transition-all hover:scale-[1.03] hover:shadow-primary/50">
                <Link to="/register">
                  Start learning free
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="glass" size="lg" className="rounded-full">
                <Link to="/courses">
                  <PlayCircle className="h-5 w-5" />
                  Explore courses
                </Link>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div variants={staggerFast} className="mt-12 grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-4">
              {stats.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    variants={fadeScale}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-md transition-all duration-300 hover:border-white/25 hover:bg-white/[0.12]"
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: "radial-gradient(circle at 50% 0%, hsl(var(--primary)/0.12), transparent 70%)" }} />
                    <Icon className={`h-5 w-5 ${item.color}`} />
                    <p className="mt-3 text-2xl font-bold">
                      <AnimatedNumber value={item.num} suffix={item.suffix} />
                    </p>
                    <p className="text-xs text-white/60">{item.label}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.6 }}
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <motion.div
            className="h-8 w-px bg-gradient-to-b from-white/40 to-transparent"
            animate={{ scaleY: [1, 1.5, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
          />
        </motion.div>
      </section>

      {/* ══════════════════════════ COURSES ══════════════════════════ */}
      <Section className="container py-20">
        <motion.div variants={fadeUp}>
          <SectionHeader
            eyebrow="Featured courses"
            title="Premium courses that feel alive"
            description="Each course card, curriculum, quiz, and lesson page is wired to scale from mock data to production REST endpoints."
            action={
              <Button asChild variant="outline" className="rounded-full">
                <Link to="/courses">
                  Browse catalog
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            }
          />
        </motion.div>
        <motion.div variants={staggerFast} className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {courses.map((course) => (
            <motion.div key={course.id} variants={fadeScale}>
              <CourseCard course={course} />
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* ══════════════════════════ CATEGORIES ══════════════════════════ */}
      <section className="border-y border-border bg-muted/40 py-20">
        <Section className="container">
          <motion.div variants={fadeUp}>
            <SectionHeader
              eyebrow="Categories"
              title="Organized for discovery"
              description="A responsive catalog with search, filters, ratings, badges, instructor context, and enrollment-ready course surfaces."
            />
          </motion.div>
          <motion.div variants={staggerFast} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, i) => {
              const Icon = categoryIcons[category.name] ?? Layers3;
              return (
                <motion.div key={category.name} variants={fadeScale}>
                  <Link to="/courses" className="group block">
                    <Card className="overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-primary/10 hover:border-primary/30">
                      <CardContent className="flex items-center justify-between p-6">
                        <div>
                          <Badge className={category.accent}>{category.name}</Badge>
                          <p className="mt-3 text-3xl font-extrabold">{category.courses}</p>
                          <p className="text-sm text-muted-foreground">Courses available</p>
                        </div>
                        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-muted transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/10">
                          <Icon className="h-7 w-7 text-muted-foreground transition-colors group-hover:text-primary" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </Section>
      </section>

      {/* ══════════════════════════ FEATURES BENTO ══════════════════════════ */}
      <section className="container py-20">
        <Section className="">
          <motion.div variants={slideRight}>
            <SectionHeader
              eyebrow="Platform capabilities"
              title="Everything your team needs"
              description="Built to handle every role, workflow, and scale — from solo instructors to enterprise academies."
            />
          </motion.div>
          <motion.div variants={staggerFast} className="mt-10 grid gap-4 md:grid-cols-3">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} variants={fadeScale} className={item.span}>
                  <Card className="group h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10">
                    <CardContent className="relative p-6">
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{ background: "radial-gradient(ellipse at 0% 0%, hsl(var(--primary)/0.06), transparent 70%)" }} />
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl premium-gradient text-white shadow-lg shadow-primary/30 transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-bold">{item.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </Section>
      </section>

      {/* ══════════════════════════ INSTRUCTORS ══════════════════════════ */}
      <section id="instructors" className="border-y border-border bg-muted/40 py-20">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <Section className="">
              <motion.div variants={slideRight}>
                <SectionHeader
                  eyebrow="Instructor showcase"
                  title="A studio for serious course creators"
                  description="Instructors get revenue analytics, sortable lessons, publishing controls, quiz authoring, upload states, and student activity signals."
                />
              </motion.div>
            </Section>
            <Section className="">
              <motion.div variants={staggerFast} className="grid gap-4 sm:grid-cols-3">
                {courses.slice(0, 3).map((course) => (
                  <motion.div key={course.instructor.id} variants={fadeScale}>
                    <Card className="group overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10">
                      <CardContent className="p-5">
                        <div className="relative">
                          <Avatar className="h-16 w-16 ring-2 ring-border transition-all duration-300 group-hover:ring-primary/50">
                            <AvatarImage src={course.instructor.avatarUrl} alt={course.instructor.name} />
                            <AvatarFallback>{course.instructor.name.slice(0, 2)}</AvatarFallback>
                          </Avatar>
                          <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[10px] text-white font-bold shadow">✓</span>
                        </div>
                        <h3 className="mt-4 font-bold text-sm">{course.instructor.name}</h3>
                        <p className="text-xs text-muted-foreground">{course.instructor.title}</p>
                        <div className="mt-4 rounded-xl bg-muted/70 p-3 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">{formatNumber(course.instructor.students)} learners</span>
                            <span className="flex items-center gap-1 font-bold">
                              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                              {course.instructor.rating}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </Section>
          </div>
        </div>
      </section>

      {/* ══════════════════════════ TESTIMONIALS ══════════════════════════ */}
      <Section className="container py-20">
        <motion.div variants={fadeUp}>
          <SectionHeader eyebrow="Testimonials" title="Designed for teams that care about finish" />
        </motion.div>
        <motion.div variants={staggerFast} className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <motion.div key={testimonial.name} variants={fadeScale}>
              <Card className="group relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10">
                <CardContent className="p-6">
                  <div className="absolute top-0 right-0 h-20 w-20 translate-x-6 -translate-y-6 rounded-full bg-primary/5 blur-2xl transition-all group-hover:bg-primary/10" />
                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">"{testimonial.quote}"</p>
                  <div className="mt-6 flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={testimonial.avatarUrl} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-bold">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.title}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* ══════════════════════════ PRICING ══════════════════════════ */}
      <section id="pricing" className="border-y border-border bg-muted/40 py-20">
        <Section className="container">
          <motion.div variants={fadeUp}>
            <SectionHeader eyebrow="Pricing" title="Plans for every academy stage" />
          </motion.div>
          <motion.div variants={staggerFast} className="mt-10 grid gap-5 lg:grid-cols-3">
            {pricing.map((plan) => {
              const Icon = plan.icon;
              return (
                <motion.div key={plan.name} variants={fadeScale}>
                  <Card className={`relative h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 ${plan.highlighted ? "border-primary shadow-glow" : "hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"}`}>
                    {plan.highlighted && (
                      <div className="absolute inset-0 pointer-events-none"
                        style={{ background: `radial-gradient(ellipse at 50% -20%, hsl(var(--primary)/0.15), transparent 70%)` }} />
                    )}
                    <CardContent className="relative p-6">
                      <div className="flex items-start justify-between">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${plan.gradient}`}>
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        {plan.highlighted ? <Badge>Popular</Badge> : null}
                      </div>
                      <h3 className="mt-4 text-xl font-bold">{plan.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
                      <div className="mt-6 flex items-end gap-1">
                        <span className="text-4xl font-extrabold">{plan.price}</span>
                        {plan.period && <span className="mb-1 text-muted-foreground">{plan.period}</span>}
                      </div>
                      <div className="mt-6 grid gap-3">
                        {plan.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2.5 text-sm">
                            <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15">
                              <Check className="h-3 w-3 text-accent" />
                            </div>
                            {feature}
                          </div>
                        ))}
                      </div>
                      <Button className="mt-8 w-full rounded-full" variant={plan.highlighted ? "default" : "outline"} asChild>
                        <Link to="/register">Choose plan</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </Section>
      </section>

      {/* ══════════════════════════ CTA BANNER ══════════════════════════ */}
      <section className="relative overflow-hidden py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="animate-orb-float-1 absolute -top-20 left-1/4 h-[400px] w-[400px] rounded-full bg-primary/20 blur-[100px]" />
          <div className="animate-orb-float-2 absolute -bottom-20 right-1/4 h-[300px] w-[300px] rounded-full bg-secondary/20 blur-[80px]" />
        </div>
        <Section className="container relative text-center">
          <motion.div variants={fadeUp} className="mx-auto max-w-2xl">
            <Badge className="mb-6 rounded-full px-4 py-1.5 text-sm">🚀 Start building today</Badge>
            <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">
              Ready to launch your{" "}
              <span className="gradient-text">learning platform?</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Connect a backend, replace the mock data, and ship a production-ready EdTech product in days.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="rounded-full shadow-lg shadow-primary/30 hover:scale-[1.03] transition-transform">
                <Link to="/register">
                  Get started free
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full">
                <Link to="/courses">Browse courses</Link>
              </Button>
            </div>
          </motion.div>
        </Section>
      </section>

      {/* ══════════════════════════ FAQ ══════════════════════════ */}
      <section id="faq" className="border-t border-border bg-muted/40 py-20">
        <Section className="container">
          <motion.div variants={fadeUp}>
            <SectionHeader eyebrow="FAQ" title="Built to connect with your backend" />
          </motion.div>
          <motion.div variants={fadeScale}>
            <Accordion type="single" collapsible className="mt-10 divide-y divide-border rounded-2xl border border-border px-5">
              {[
                ["How does it connect to ASP.NET Core?", "Axios services use VITE_API_BASE_URL and JWT interceptors for authenticated REST requests."],
                ["Can I use real JWT refresh tokens?", "Yes. The interceptor calls /auth/refresh and replays the failed request after new tokens are stored."],
                ["Does the frontend work without the backend?", "Yes. Mock fallback is enabled for local UI review and can be disabled with VITE_ENABLE_MOCK_FALLBACK=false."],
                ["Is it responsive?", "The layouts are mobile-first with responsive sidebars, grids, cards, tables, dialogs, and learning views."],
              ].map(([question, answer]) => (
                <AccordionItem key={question} value={question}>
                  <AccordionTrigger className="py-5 text-left font-semibold hover:text-primary">{question}</AccordionTrigger>
                  <AccordionContent className="pb-5 text-muted-foreground">{answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </Section>
      </section>
    </div>
  );
}

export default LandingPage;
