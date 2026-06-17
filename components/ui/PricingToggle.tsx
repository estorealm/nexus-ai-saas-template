"use client";

import { cn } from "@/lib/utils";

interface PricingToggleProps {
  isAnnual: boolean;
  onChange: (isAnnual: boolean) => void;
}

export function PricingToggle({ isAnnual, onChange }: PricingToggleProps) {
  return (
    <div className="flex items-center gap-4">
      <span
        className={cn(
          "text-sm font-medium transition-colors",
          !isAnnual ? "text-white" : "text-[#8B8BA7]"
        )}
      >
        Monthly
      </span>
      <button
        role="switch"
        aria-checked={isAnnual}
        onClick={() => onChange(!isAnnual)}
        className={cn(
          "relative w-12 h-6 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500",
          isAnnual
            ? "bg-gradient-to-r from-violet-600 to-cyan-500"
            : "bg-white/[0.08] border border-white/[0.12]"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-300 shadow-sm",
            isAnnual && "translate-x-6"
          )}
        />
      </button>
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "text-sm font-medium transition-colors",
            isAnnual ? "text-white" : "text-[#8B8BA7]"
          )}
        >
          Annual
        </span>
        <span className="bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold px-2 py-0.5 rounded-full">
          Save 20%
        </span>
      </div>
    </div>
  );
}
