import { Star } from "lucide-react";
import { TESTIMONIAL_TICKER } from "@/lib/data";

export function TestimonialTicker() {
  const doubled = [...TESTIMONIAL_TICKER, ...TESTIMONIAL_TICKER];

  return (
    <section className="relative overflow-hidden border-t border-b border-white/[0.06]" style={{ paddingTop: '96px', paddingBottom: '96px' }}>
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0A0A0F] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0A0A0F] to-transparent z-10 pointer-events-none" />

      <div className="relative">
        <div className="animate-marquee gap-4">
          {doubled.map((quote, i) => (
            <div
              key={i}
              style={{
                minWidth: '300px',
                flexShrink: 0,
                margin: '0 8px',
                background: '#111118',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                padding: '24px',
              }}
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, si) => (
                  <Star key={si} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p style={{ color: '#8B8BA7', fontSize: '14px', lineHeight: 1.6, fontStyle: 'italic' }}>
                &ldquo;{quote}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
