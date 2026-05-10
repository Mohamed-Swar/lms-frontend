import { LogOut, Menu, Moon, Search, Sparkles, Sun, UserRound, X, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { BrandMark } from "@/components/navigation/brand-mark";
import { NotificationCenter } from "@/components/navigation/notification-center";
import { publicNavItems } from "@/constants/navigation";
import { useAuthStore } from "@/store/auth-store";
import { useThemeStore } from "@/store/theme-store";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeIndicator, setActiveIndicator] = useState({ left: 0, width: 0, opacity: 0 });
  const navRef = useRef<HTMLDivElement>(null);

  // Scroll-aware navbar shrink
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setMobileOpen(false), [location.pathname]);

  const handleLogout = () => { logout(); navigate("/"); };

  const handleHashNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const hash = href.slice(href.indexOf("#") + 1);
    e.preventDefault();
    const scroll = () => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (location.pathname === "/") scroll();
    else { navigate("/"); setTimeout(scroll, 120); }
  };

  // Hover indicator tracker
  const handleNavHover = (el: HTMLElement | null) => {
    if (!el || !navRef.current) return;
    const navRect = navRef.current.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    setActiveIndicator({ left: elRect.left - navRect.left, width: elRect.width, opacity: 1 });
  };

  return (
    <>
      {/* ─────────────────────────────────────────────────────────── */}
      {/* NAVBAR                                                       */}
      {/* ─────────────────────────────────────────────────────────── */}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "top-0" : "top-3",
        )}
      >
        {/* Floating pill wrapper */}
        <div
          className={cn(
            "mx-auto transition-all duration-500",
            scrolled
              ? "max-w-full rounded-none border-b border-white/[0.08] bg-background/90 px-0 shadow-[0_8px_32px_-8px_hsl(var(--primary)/0.15)] backdrop-blur-2xl"
              : "max-w-[1200px] rounded-2xl border border-white/[0.12] bg-background/75 px-2 shadow-[0_8px_40px_-12px_hsl(var(--primary)/0.2)] backdrop-blur-2xl",
          )}
          style={{
            // Animated gradient border on the floating pill
            ...(!scrolled
              ? {
                backgroundImage:
                  "linear-gradient(hsl(var(--background)/0.8), hsl(var(--background)/0.8)), linear-gradient(135deg, hsl(var(--primary)/0.4), hsl(var(--secondary)/0.3), hsl(var(--accent)/0.3), hsl(var(--primary)/0.4))",
                backgroundOrigin: "border-box",
                backgroundClip: "padding-box, border-box",
              }
              : {}),
          }}
        >
          {/* Gradient shimmer line — top of pill */}
          {!scrolled && (
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          )}

          <div className={cn("flex items-center gap-4", scrolled ? "container h-[3.75rem]" : "h-[3.75rem] px-4")}>
            {/* ── Brand ── */}
            <BrandMark />

            {/* ── Desktop Nav with hover indicator ── */}
            <nav
              ref={navRef}
              className="relative hidden items-center gap-0.5 md:flex"
              aria-label="Primary navigation"
              onMouseLeave={() => setActiveIndicator((s) => ({ ...s, opacity: 0 }))}
            >
              {/* Sliding hover pill indicator */}
              <span
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 rounded-lg bg-primary/10 transition-all duration-200 ease-out"
                style={{
                  left: activeIndicator.left,
                  width: activeIndicator.width,
                  height: "2.25rem",
                  opacity: activeIndicator.opacity,
                }}
              />

              {publicNavItems.map((item) => {
                const isHashLink = item.href.includes("#");
                const linkClass = "relative z-10 rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 hover:text-foreground";

                if (isHashLink) {
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleHashNav(e, item.href)}
                      onMouseEnter={(e) => handleNavHover(e.currentTarget)}
                      className={cn(linkClass, "cursor-pointer text-muted-foreground")}
                    >
                      {item.label}
                    </a>
                  );
                }
                return (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    onMouseEnter={(e) => handleNavHover(e.currentTarget)}
                    className={({ isActive }) =>
                      cn(linkClass, isActive ? "text-foreground font-semibold" : "text-muted-foreground")
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>

            {/* ── Spacer ── */}
            <div className="flex-1" />

            {/* ── Right action cluster ── */}
            <div className="flex items-center gap-1">

              {/* Search */}
              <Button
                variant="ghost"
                size="icon"
                className="hidden text-muted-foreground hover:text-foreground md:flex"
                onClick={() => navigate("/courses")}
                aria-label="Search courses"
              >
                <Search className="h-[17px] w-[17px]" />
              </Button>

              {/* Theme */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="text-muted-foreground hover:text-foreground"
                aria-label="Toggle theme"
              >
                <span className="relative flex h-[17px] w-[17px] items-center justify-center">
                  <Sun
                    className={cn(
                      "absolute h-[17px] w-[17px] transition-all duration-300",
                      theme === "dark" ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0",
                    )}
                  />
                  <Moon
                    className={cn(
                      "absolute h-[17px] w-[17px] transition-all duration-300",
                      theme === "dark" ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100",
                    )}
                  />
                </span>
              </Button>

              {/* Notifications */}
              <NotificationCenter />

              {/* Divider */}
              <div className="mx-1 hidden h-5 w-px bg-border/60 sm:block" />

              {/* Auth */}
              {isAuthenticated && user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      className="group ml-1 flex items-center gap-2.5 rounded-xl border border-border/60 bg-muted/40 py-1 pl-1 pr-3 text-sm font-medium transition-all duration-200 hover:border-primary/50 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      aria-label="Profile menu"
                    >
                      <Avatar className="h-7 w-7 ring-1 ring-border group-hover:ring-primary/50 transition-all duration-200">
                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                        <AvatarFallback className="text-xs">{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <span className="hidden max-w-[100px] truncate sm:block">{user.name.split(" ")[0]}</span>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 rounded-xl border-border/50 bg-card/90 backdrop-blur-xl">
                    <div className="px-3 py-3">
                      <p className="text-sm font-bold">{user.name}</p>
                      <p className="mt-0.5 text-xs capitalize text-muted-foreground">{user.role} · Active</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild className="rounded-lg">
                      <Link to={user.role === "instructor" ? "/instructor" : user.role === "admin" ? "/admin" : "/student"}>
                        <UserRound className="h-4 w-4" /> Dashboard
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="rounded-lg">
                      <Link to="/profile"><UserRound className="h-4 w-4" /> Profile</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onSelect={handleLogout} className="rounded-lg text-destructive focus:text-destructive">
                      <LogOut className="h-4 w-4" /> Sign out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="hidden items-center gap-2 sm:flex">
                  <Button variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground">
                    <Link to="/login">Log in</Link>
                  </Button>
                  {/* Animated CTA button */}
                  <Link
                    to="/register"
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-primary via-secondary to-accent px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all duration-300 hover:scale-[1.04] hover:shadow-xl hover:shadow-primary/35 active:scale-[0.98]"
                    style={{ backgroundSize: "200% 200%" }}
                  >
                    {/* Shimmer overlay */}
                    <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-white/20 transition-transform duration-700 group-hover:translate-x-full" />
                    <Zap className="h-3.5 w-3.5" />
                    Start free
                  </Link>
                </div>
              )}

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen((o) => !o)}
                className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 bg-muted/40 text-muted-foreground transition-colors hover:text-foreground md:hidden"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────── */}
      {/* MOBILE MENU — full-width slide-down panel                   */}
      {/* ─────────────────────────────────────────────────────────── */}
      <div
        className={cn(
          "fixed inset-x-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur-2xl transition-all duration-300 md:hidden",
          mobileOpen ? "top-[3.75rem] opacity-100" : "-top-full opacity-0 pointer-events-none",
        )}
      >
        <div className="container grid gap-1 py-4">
          {publicNavItems.map((item) => {
            const isHashLink = item.href.includes("#");
            if (isHashLink) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => { handleHashNav(e, item.href); setMobileOpen(false); }}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
                >
                  {item.label}
                </a>
              );
            }
            return (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                    isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )
                }
              >
                {item.label}
              </NavLink>
            );
          })}
          {!isAuthenticated && (
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border pt-4">
              <Button variant="outline" asChild className="rounded-xl"><Link to="/login">Log in</Link></Button>
              <Link
                to="/register"
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary py-2 text-sm font-semibold text-white shadow-md shadow-primary/20"
              >
                <Sparkles className="h-3.5 w-3.5" /> Start free
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Spacer so content isn't hidden under floating navbar */}
      <div className="h-[4.5rem]" />
    </>
  );
}
