import React from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
}

export const Logo: React.FC<LogoProps> = ({ 
  className, 
  showText = true,
  size = "md" 
}) => {
  const sizes = {
    sm: "w-10 h-10",
    md: "w-16 h-16",
    lg: "w-24 h-24",
    xl: "w-36 h-36",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
    xl: "text-5xl",
  };

  const sloganSizes = {
    sm: "text-[6px]",
    md: "text-[8px]",
    lg: "text-[10px]",
    xl: "text-[12px]",
  };

  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div className={cn("relative", sizes[size])}>
        {/* Hexagonal Molecular Background */}
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-sm"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main Hexagon */}
          <path
            d="M50 5L89 27.5V72.5L50 95L11 72.5V27.5L50 5Z"
            className="fill-brand/5 stroke-brand"
            strokeWidth="2"
          />
          {/* Inner Decorative Bonds */}
          <path
            d="M50 20L76 35V65L50 80L24 65V35L50 20Z"
            className="stroke-brand/20"
            strokeWidth="1"
            strokeDasharray="4 2"
          />
          {/* Central Molecule Circle */}
          <circle cx="50" cy="50" r="18" className="fill-brand" />
          
          {/* Atomic / Chemical symbol in white */}
          <path
            d="M42 42L58 58M58 42L42 58"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="50" cy="50" r="12" stroke="white" strokeWidth="1.5" strokeDasharray="2 1" />

          {/* Molecule Connectivity Dots */}
          <circle cx="50" cy="5" r="3" className="fill-brand" />
          <circle cx="89" cy="27.5" r="3" className="fill-brand" />
          <circle cx="89" cy="72.5" r="3" className="fill-brand" />
          <circle cx="50" cy="95" r="3" className="fill-brand" />
          <circle cx="11" cy="72.5" r="3" className="fill-brand" />
          <circle cx="11" cy="27.5" r="3" className="fill-brand" />
        </svg>
      </div>
      {showText && (
        <div className="text-center">
          <h1 className={cn("font-black tracking-tighter text-black leading-none uppercase", textSizes[size])}>
            ChemWise<span className="text-brand">PH</span>
          </h1>
          <p className={cn("text-outline font-bold uppercase tracking-[0.2em] mt-1 leading-tight", sloganSizes[size])}>
            Study Smart. Prepare with Direction.
          </p>
        </div>
      )}
    </div>
  );
};
