import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

export function TestimonialsSection() {
  return (
    <section style={{ paddingTop: '96px', paddingBottom: '96px' }} id="testimonials">
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 48px' }}>
        <div className="flex justify-center">
          <SectionHeading
            eyebrow="Customer Stories"
            title={<>Loved by teams at <span className="gradient-text">every stage</span></>}
            description="From two-person startups to 500-person enterprises — here's what teams building on Nexus are saying."
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-4">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8 flex flex-col transition-all duration-300 hover:border-violet-500/30 hover:bg-white/[0.05] hover:-translate-y-0.5 will-change-transform"
            >
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <blockquote className="text-[#8B8BA7] text-sm leading-relaxed mb-6 flex-1 italic">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3 pt-5 border-t border-white/[0.05]">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${testimonial.avatar_color} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                  {testimonial.initials}
                </div>
                <div>
                  <p className="text-white font-medium text-sm">{testimonial.name}</p>
                  <p className="text-[#8B8BA7]/70 text-xs mt-0.5">
                    {testimonial.role} · {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
