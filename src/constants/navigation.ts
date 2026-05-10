import {
  BarChart3,
  BookMarked,
  Compass,
  FileQuestion,
  GraduationCap,
  LayoutDashboard,
  LibraryBig,
  Settings,
  Shield,
  User,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { UserRole } from "@/types";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  roles?: UserRole[];
};

export const publicNavItems = [
  { label: "Courses", href: "/courses" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Instructors", href: "/#instructors" },
  { label: "FAQ", href: "/#faq" },
];

export const dashboardNavItems: NavItem[] = [
  { label: "Student Hub", href: "/student", icon: LayoutDashboard, roles: ["student"] },
  { label: "Browse Courses", href: "/courses", icon: Compass, roles: ["student"] },
  { label: "My Profile", href: "/profile", icon: User, roles: ["student", "instructor", "admin"] },
  { label: "Instructor", href: "/instructor", icon: BarChart3, roles: ["instructor"] },
  { label: "Course Studio", href: "/instructor/courses", icon: BookMarked, roles: ["instructor"] },
  { label: "Quiz Studio", href: "/instructor/quizzes", icon: FileQuestion, roles: ["instructor"] },
  { label: "Admin Console", href: "/admin", icon: Shield, roles: ["admin"] },
  { label: "Users", href: "/admin#users", icon: Users, roles: ["admin"] },
  { label: "Catalog", href: "/admin#catalog", icon: LibraryBig, roles: ["admin"] },
  { label: "Settings", href: "/profile#settings", icon: Settings, roles: ["student", "instructor", "admin"] },
];

export const brand = {
  name: "Learning Management System",
  shortName: "LMS",
  icon: GraduationCap,
};
