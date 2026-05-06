import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  selected?: boolean;
  interactive?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, selected, interactive, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "bg-surface-white rounded-lg p-4 shadow-card",
          "transition-all duration-fast",
          interactive && "cursor-pointer hover:shadow-card-hover active:shadow-none active:bg-surface-base",
          selected && "border-2 border-brand bg-brand-ghost shadow-none",
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = "Card";

export { Card, type CardProps };
