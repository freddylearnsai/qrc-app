"use client";

import { cn } from "@/lib/utils";

interface ChipProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  id?: string;
}

function Chip({ label, active = false, onClick, id }: ChipProps) {
  return (
    <button
      id={id}
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center rounded-full px-4 py-2 text-sm font-bold",
        "transition-all duration-fast min-h-[36px]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
        active
          ? "bg-brand text-white shadow-card"
          : "bg-surface-base text-black hover:bg-surface-high"
      )}
    >
      {label}
    </button>
  );
}

export { Chip, type ChipProps };
