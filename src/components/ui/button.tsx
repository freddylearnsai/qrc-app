"use client";

import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "default" | "sm" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white hover:bg-brand-dark active:scale-[0.97] shadow-card hover:shadow-card-hover",
  secondary:
    "border-2 border-brand text-brand bg-transparent hover:bg-brand-ghost active:scale-[0.97]",
  ghost:
    "text-brand bg-transparent hover:bg-brand-ghost active:bg-brand-ghost",
};

const sizeStyles: Record<ButtonSize, string> = {
  default: "px-6 min-h-[48px] text-body",
  sm: "px-4 min-h-[36px] text-sm",
  lg: "px-8 min-h-[56px] text-body",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-md font-sans font-bold",
          "transition-all duration-fast",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
          "disabled:opacity-50 disabled:pointer-events-none",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        disabled={disabled}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button, type ButtonProps };
