import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type RatingProps = {
  value: number;
  reviews?: number;
  className?: string;
};

export function Rating({ value, reviews, className }: RatingProps) {
  return (
    <div className={cn("flex items-center gap-1 text-sm", className)} aria-label={`Rating ${value} out of 5`}>
      <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
      <span className="font-semibold">{value.toFixed(1)}</span>
      {reviews ? <span className="text-muted-foreground">({reviews.toLocaleString()})</span> : null}
    </div>
  );
}
