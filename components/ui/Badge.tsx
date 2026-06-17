import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "new" | "popular" | "improved" | "fixed" | "beta";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const variants = {
    default:
      "bg-violet-500/10 border border-violet-500/20 text-violet-300",
    new:
      "bg-cyan-500/10 border border-cyan-500/20 text-cyan-300",
    popular:
      "bg-gradient-to-r from-violet-600 to-cyan-500 text-white border-0",
    improved:
      "bg-violet-500/10 border border-violet-500/20 text-violet-300",
    fixed:
      "bg-white/[0.05] border border-white/[0.10] text-[#8B8BA7]",
    beta:
      "bg-pink-500/10 border border-pink-500/20 text-pink-300",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
