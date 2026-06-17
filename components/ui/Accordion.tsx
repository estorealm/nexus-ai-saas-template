"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FAQItem } from "@/types";

interface AccordionProps {
  items: FAQItem[];
  className?: string;
}

export function Accordion({ items, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item, index) => (
        <div
          key={index}
          className="bg-white/[0.03] border border-white/[0.08] rounded-xl overflow-hidden transition-all duration-200 hover:border-violet-500/30"
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full flex items-center justify-between p-6 text-left gap-4"
            aria-expanded={openIndex === index}
          >
            <span className="font-semibold text-white text-base leading-snug">
              {item.question}
            </span>
            <ChevronDown
              className={cn(
                "shrink-0 w-5 h-5 text-[#8B8BA7] transition-transform duration-300",
                openIndex === index && "rotate-180 text-violet-400"
              )}
            />
          </button>
          <div
            className={cn(
              "overflow-hidden transition-all duration-300 ease-in-out",
              openIndex === index ? "max-h-96" : "max-h-0"
            )}
          >
            <p className="px-6 pb-6 text-[#8B8BA7] leading-relaxed text-sm">
              {item.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
