import { GraduationCap } from "lucide-react";

export function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 shadow-soft">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg premium-gradient text-white">
          <GraduationCap className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold">Loading workspace</p>
          <p className="text-xs text-muted-foreground">Preparing your learning experience</p>
        </div>
      </div>
    </div>
  );
}
