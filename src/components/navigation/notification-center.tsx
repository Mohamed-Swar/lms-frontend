import { Bell, CalendarClock, CheckCheck, MessageCircle, Trophy } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const notificationFeed = [
  {
    id: "n-1",
    title: "Quiz feedback is ready",
    description: "Authentication and API Integration",
    time: "8 min",
    icon: Trophy,
    unread: true,
  },
  {
    id: "n-2",
    title: "Instructor replied to your note",
    description: "JWT refresh interceptors lesson",
    time: "1h",
    icon: MessageCircle,
    unread: true,
  },
  {
    id: "n-3",
    title: "Office hour starts tomorrow",
    description: "Full-Stack React and ASP.NET Core Mastery",
    time: "Mar 6",
    icon: CalendarClock,
    unread: false,
  },
];

export function NotificationCenter() {
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const unreadCount = useMemo(
    () => notificationFeed.filter((item) => item.unread && !readIds.has(item.id)).length,
    [readIds],
  );

  const markAllRead = () => {
    setReadIds(new Set(notificationFeed.map((item) => item.id)));
    toast.success("Notifications marked as read");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 ? (
            <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold leading-none text-destructive-foreground">
              {unreadCount}
            </span>
          ) : null}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between border-b border-border p-4">
          <div>
            <p className="font-semibold">Notifications</p>
            <p className="text-xs text-muted-foreground">{unreadCount} unread updates</p>
          </div>
          <Button variant="ghost" size="sm" onClick={markAllRead}>
            <CheckCheck className="h-4 w-4" />
            Read
          </Button>
        </div>
        <div className="max-h-96 overflow-y-auto p-2">
          {notificationFeed.map((item) => {
            const Icon = item.icon;
            const isUnread = item.unread && !readIds.has(item.id);

            return (
              <DropdownMenuItem
                key={item.id}
                className="items-start gap-3 p-3"
                onSelect={() => setReadIds((current) => new Set(current).add(item.id))}
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate font-semibold">{item.title}</span>
                    {isUnread ? <Badge variant="destructive">New</Badge> : null}
                  </span>
                  <span className="mt-1 block truncate text-xs text-muted-foreground">{item.description}</span>
                </span>
                <span className="text-xs text-muted-foreground">{item.time}</span>
              </DropdownMenuItem>
            );
          })}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
