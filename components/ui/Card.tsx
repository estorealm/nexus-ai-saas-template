import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function Card({ children, className, hover = false, glow = false, ...props }: CardProps) {
  return (
    <div
      {...props}
      className={cn(
        "glass-card rounded-2xl p-8",
        hover &&
          "transition-all duration-300 will-change-transform hover:-translate-y-1 hover:border-violet-500/30 hover:bg-white/5 hover:shadow-glow-violet cursor-pointer",
        glow && "shadow-glow-violet",
        className
      )}
    >
      {children}
    </div>
  );
}
