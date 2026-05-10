import { zodResolver } from "@hookform/resolvers/zod";
import { Code2, KeyRound, Mail } from "lucide-react";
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

const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginForm = z.infer<typeof loginSchema>;

function LoginPage() {
  const [role, setRole] = useState<UserRole>("student");
  const [isLoading, setIsLoading] = useState(false);
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "student@lms.dev",
      password: "password123",
    },
  });

  const onSubmit = async (values: LoginForm) => {
    setIsLoading(true);
    try {
      const response = await authService.login({ ...values, role });
      setAuth(response.user, response.tokens);
      toast.success("Welcome back", { description: `Signed in as ${response.user.name}` });
      navigate(role === "instructor" ? "/instructor" : "/student");
    } catch {
      toast.error("Login failed", { description: "Check your credentials or API connection." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="container grid min-h-[calc(100svh-4.5rem)] gap-8 py-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
      <div className="relative hidden min-h-[620px] overflow-hidden rounded-lg lg:block">
        <img
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85"
          alt="Online learning team"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/86 via-indigo-950/50 to-cyan-800/40" />
        <div className="absolute bottom-8 left-8 right-8 text-white">
          <p className="text-sm font-semibold uppercase text-cyan-200">Secure LMS access</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight">Continue building skill momentum.</h1>
          <p className="mt-4 max-w-lg text-white/75">
            Protected routes, JWT token storage, refresh handling, and role-based dashboards are already wired.
          </p>
        </div>
      </div>
      <Card className="mx-auto w-full max-w-md">
        <CardContent className="p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold">Login</h1>
            <p className="mt-2 text-sm text-muted-foreground">Choose your workspace and sign in to continue.</p>
          </div>
          <Tabs
            value={role}
            onValueChange={(value) => {
              const selectedRole = value as UserRole;
              setRole(selectedRole);
              setValue("email", `${selectedRole}@lms.dev`);
            }}
            className="mb-6"
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="student">Student</TabsTrigger>
              <TabsTrigger value="instructor">Instructor</TabsTrigger>
            </TabsList>
          </Tabs>
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="email" className="pl-9" placeholder={`${role}@lms.dev`} {...register("email")} />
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
              {isLoading ? "Signing in..." : "Sign in"}
            </Button>
          </form>
          <div className="my-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px bg-border" />
            <span>or continue with</span>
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
            New here?{" "}
            <Link to="/register" className="font-semibold text-primary hover:underline">
              Create an account
            </Link>
          </p>
        </CardContent>
      </Card>
    </section>
  );
}

export default LoginPage;
