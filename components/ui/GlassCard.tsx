import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  hover = true,
  glow = false,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "bg-white/[0.03] border border-white/[0.08] rounded-2xl backdrop-blur-sm",
        hover && "transition-all duration-300 hover:border-violet-500/30 hover:bg-white/[0.05] hover:-translate-y-0.5 will-change-transform",
        glow && "shadow-glow-violet",
        className
      )}
    >
      {children}
    </div>
  );
}
