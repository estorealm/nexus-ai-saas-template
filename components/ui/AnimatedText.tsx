"use client";

import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  children: React.ReactNode;
  variant?: "gradient" | "gradient-pink" | "default";
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "span" | "p";
}

export function AnimatedText({
  children,
  variant = "gradient",
  className,
  as: Tag = "span",
}: AnimatedTextProps) {
  const variants = {
    gradient: "gradient-text",
    "gradient-pink": "gradient-text-pink",
    default: "text-text-primary",
  };

  return (
    <Tag className={cn(variants[variant], className)}>{children}</Tag>
  );
}
