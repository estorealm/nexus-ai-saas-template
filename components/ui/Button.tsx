"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "gradient" | "ghost" | "outline" | "surface";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "gradient", size = "md", children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";

    const variants = {
      gradient:
        "bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:shadow-glow-violet hover:scale-[1.02] active:scale-100 will-change-transform",
      ghost:
        "border border-white/20 text-white hover:bg-white/5 hover:border-white/40 transition-all duration-200",
      outline:
        "border border-violet-500 text-violet-400 hover:bg-violet-500 hover:text-white hover:shadow-glow-violet",
      surface:
        "bg-white/[0.03] border border-white/[0.08] text-[#F8F8FF] hover:border-violet-500/40 hover:bg-violet-500/5",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-sm",
      lg: "px-8 py-4 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
