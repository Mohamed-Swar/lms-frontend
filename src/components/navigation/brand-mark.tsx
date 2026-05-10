import { Link } from "react-router-dom";
import { brand } from "@/constants/navigation";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  compact?: boolean;
  className?: string;
};

export function BrandMark({ compact, className }: BrandMarkProps) {
  const Icon = brand.icon;

  return (
    <Link to="/" className={cn("flex items-center gap-3", className)} aria-label="Learning Management System home">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg premium-gradient text-white shadow-glow">
        <Icon className="h-5 w-5" />
      </span>
      {!compact ? (
        <span className="leading-tight">
          <span className="block text-sm font-bold">{brand.shortName}</span>
          <span className="block text-xs text-muted-foreground">Premium academy</span>
        </span>
      ) : null}
    </Link>
  );
}
