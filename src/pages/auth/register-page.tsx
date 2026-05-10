import { zodResolver } from "@hookform/resolvers/zod";
import { Code2, KeyRound, Mail, UserPlus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { authService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth-store";
import type { UserRole } from "@/types";

const registerSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type RegisterForm = z.infer<typeof registerSchema>;

function RegisterPage() {
  const [role, setRole] = useState<UserRole>("student");
  const [isLoading, setIsLoading] = useState(false);
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: RegisterForm) => {
    setIsLoading(true);
    try {
      const response = await authService.register({ ...values, role });
      setAuth(response.user, response.tokens);
      toast.success("Account created", { description: "Your LMS workspace is ready." });
      navigate(role === "instructor" ? "/instructor" : "/student");
    } catch {
      toast.error("Registration failed", { description: "Please check the form and backend connection." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="container grid min-h-[calc(100svh-4.5rem)] gap-8 py-10 lg:grid-cols-[0.85fr_1fr] lg:items-center">
      <Card className="mx-auto w-full max-w-md">
        <CardContent className="p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold">Create account</h1>
            <p className="mt-2 text-sm text-muted-foreground">Register as a learner or instructor and enter the correct dashboard.</p>
          </div>
          <Tabs value={role} onValueChange={(value) => setRole(value as UserRole)} className="mb-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="student">Student</TabsTrigger>
              <TabsTrigger value="instructor">Instructor</TabsTrigger>
            </TabsList>
          </Tabs>
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <div className="relative">
                <UserPlus className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="name" className="pl-9" placeholder="Maya Carter" {...register("name")} />
              </div>
              {errors.name ? <p className="text-sm text-destructive">{errors.name.message}</p> : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="email" className="pl-9" placeholder="you@company.com" {...register("email")} />
              </div>
              {errors.email ? <p className="text-sm text-destructive">{errors.email.message}</p> : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="password" type="password" className="pl-9" {...register("password")} />
              </div>
              {errors.password ? <p className="text-sm text-destructive">{errors.password.message}</p> : null}
            </div>
            <Button className="w-full" type="submit" disabled={isLoading}>
              {isLoading ? "Creating account..." : "Create workspace"}
            </Button>
          </form>
          <div className="my-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px bg-border" />
            <span>or register with</span>
            <span className="h-px bg-border" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline">
              <Code2 className="h-4 w-4" />
              GitHub
            </Button>
            <Button variant="outline">
              <Mail className="h-4 w-4" />
              Google
            </Button>
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already registered?{" "}
            <Link to="/login" className="font-semibold text-primary hover:underline">
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
      <div className="relative hidden min-h-[620px] overflow-hidden rounded-lg lg:block">
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85"
          alt="Instructor presenting online course strategy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/88 via-blue-950/55 to-emerald-800/35" />
        <div className="absolute bottom-8 left-8 right-8 text-white">
          <p className="text-sm font-semibold uppercase text-emerald-200">Launch a premium academy</p>
          <h2 className="mt-3 text-4xl font-bold leading-tight">Everything needed to browse, learn, teach, and measure.</h2>
          <p className="mt-4 max-w-lg text-white/75">
            The frontend is ready for real backend endpoints while staying fully interactive for local review.
          </p>
        </div>
      </div>
    </section>
  );
}

export default RegisterPage;
