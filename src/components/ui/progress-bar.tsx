import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number; // 0-100
  className?: string;
  size?: "sm" | "md";
}

function ProgressBar({ value, className, size = "md" }: ProgressBarProps) {
  const clamped = Math.min(Math.max(value, 0), 100);
  const heightClass = size === "sm" ? "h-1.5" : "h-2.5";

  return (
    <div
      className={cn("w-full rounded-full bg-surface-high overflow-hidden", heightClass, className)}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn("h-full rounded-full bg-brand transition-all duration-base", heightClass)}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

export { ProgressBar, type ProgressBarProps };
