import { LogOut } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/navigation/brand-mark";
import { dashboardNavItems } from "@/constants/navigation";
import { useAuthStore } from "@/store/auth-store";
import { cn } from "@/lib/utils";

type DashboardSidebarProps = {
  onNavigate?: () => void;
};

export function DashboardSidebar({ onNavigate }: DashboardSidebarProps) {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const visibleItems = dashboardNavItems.filter((item) => !item.roles || (user?.role && item.roles.includes(user.role)));

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <aside className="flex h-full flex-col border-r border-border bg-card/70">
      <div className="p-4">
        <BrandMark />
      </div>
      <nav className="flex-1 space-y-1 px-3" aria-label="Workspace navigation">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.href}
              to={item.href}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                  isActive && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
                )
              }
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
      {user ? (
        <div className="border-t border-border p-4">
          <div className="mb-3 flex items-center gap-3">
            <Avatar>
              <AvatarImage src={user.avatarUrl} alt={user.name} />
              <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{user.name}</p>
              <p className="truncate text-xs capitalize text-muted-foreground">{user.role}</p>
            </div>
          </div>
          <Button variant="outline" className="w-full justify-start" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      ) : null}
    </aside>
  );
}
