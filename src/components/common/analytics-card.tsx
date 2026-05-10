import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type AnalyticsCardProps = {
  label: string;
  value: string;
  change: string;
  trend?: "up" | "down" | "neutral";
  icon: LucideIcon;
  className?: string;
};

export function AnalyticsCard({ label, value, change, trend = "neutral", icon: Icon, className }: AnalyticsCardProps) {
  const TrendIcon = trend === "up" ? ArrowUpRight : trend === "down" ? ArrowDownRight : Minus;

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-2 text-2xl font-bold">{value}</p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="h-5 w-5" />
          </div>
        </div>
        <div
          className={cn(
            "mt-4 inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold",
            trend === "up" && "bg-accent/10 text-accent",
            trend === "down" && "bg-destructive/10 text-destructive",
            trend === "neutral" && "bg-muted text-muted-foreground",
          )}
        >
          <TrendIcon className="h-3.5 w-3.5" />
          {change}
        </div>
      </CardContent>
    </Card>
  );
}
