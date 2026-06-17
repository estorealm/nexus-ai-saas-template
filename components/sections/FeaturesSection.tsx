"use client";

import { Workflow, Plug, Brain, BarChart3, Users, Shield } from "lucide-react";
import { FEATURES } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Workflow, Plug, Brain, BarChart3, Users, Shield,
};

export function FeaturesSection() {
  return (
    <section style={{ paddingTop: '96px', paddingBottom: '96px' }} id="features">
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 48px' }}>
        <div className="flex justify-center">
          <SectionHeading
            eyebrow="Platform Features"
            title={<>Everything you need to <span className="gradient-text">automate at scale</span></>}
            description="Nexus gives every team the tools to connect, automate, and scale — from a single workflow to thousands running in parallel."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
          {FEATURES.map((feature, i) => {
            const Icon = ICON_MAP[feature.icon] || Workflow;
            return (
              <div
                key={feature.id}
                className="group transition-all duration-300 hover:-translate-y-0.5 will-change-transform"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '16px',
                  padding: '32px',
                }}
              >
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-6 group-hover:bg-violet-500/20 group-hover:border-violet-500/40 transition-all duration-300">
                  <Icon className="w-5 h-5 text-violet-400" />
                </div>

                <h3 className="text-white font-semibold text-lg mb-3">
                  {feature.title}
                </h3>
                <p className="text-[#8B8BA7] text-sm leading-relaxed mb-5">
                  {feature.description}
                </p>

                {feature.bullets && (
                  <ul className="space-y-2 mt-4 border-t border-white/[0.05] pt-4">
                    {feature.bullets.slice(0, 3).map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-xs text-[#8B8BA7]">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-1.5 flex-shrink-0" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
