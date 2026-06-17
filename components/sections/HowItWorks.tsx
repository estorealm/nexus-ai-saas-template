"use client";

import { Plug, Workflow, Play } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  {
    step: "01",
    icon: Plug,
    title: "Connect your tools",
    description:
      "Browse 500+ integrations and connect your existing stack in minutes. OAuth authentication means no API keys, no configuration files — just click and connect.",
    color: "violet",
  },
  {
    step: "02",
    icon: Workflow,
    title: "Build your workflow",
    description:
      "Use our drag-and-drop visual builder to map out your automation. Add triggers, conditions, actions, and branching logic — all without writing code.",
    color: "cyan",
  },
  {
    step: "03",
    icon: Play,
    title: "Watch it run",
    description:
      "Publish your workflow and let Nexus handle the rest. Monitor execution in real time, track performance, and get notified when something needs your attention.",
    color: "pink",
  },
];

const colorMap = {
  violet: {
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
    icon: "text-violet-400",
    step: "text-violet-400 border-violet-500/30 bg-violet-500/10",
  },
  cyan: {
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    icon: "text-cyan-400",
    step: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
  },
  pink: {
    bg: "bg-pink-500/10",
    border: "border-pink-500/20",
    icon: "text-pink-400",
    step: "text-pink-400 border-pink-500/30 bg-pink-500/10",
  },
} as const;

export function HowItWorks() {
  return (
    <section className="bg-[#111118]/50" style={{ paddingTop: '96px', paddingBottom: '96px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 48px' }}>
        <div className="flex justify-center">
          <SectionHeading
            eyebrow="How It Works"
            title={<>From zero to <span className="gradient-text">automated in minutes</span></>}
            description="No training courses, no IT tickets, no waiting. Most teams build and deploy their first workflow in under 20 minutes."
          />
        </div>

        <div className="relative mt-4">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-[3.5rem] left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-px z-0 pointer-events-none">
            <div className="h-full bg-gradient-to-r from-violet-500/30 via-cyan-500/30 to-pink-500/30" />
          </div>

          <div className="relative z-10 grid lg:grid-cols-3 gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const colors = colorMap[step.color as keyof typeof colorMap];

              return (
                <div
                  key={i}
                  className="flex flex-col items-center transition-all duration-300 hover:-translate-y-0.5 will-change-transform"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '16px',
                    padding: '40px 32px',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'rgba(108,71,255,0.1)',
                      border: '1px solid rgba(108,71,255,0.3)',
                      color: '#A78BFA',
                      fontFamily: 'monospace',
                      fontSize: '14px',
                      fontWeight: 700,
                      marginBottom: '24px',
                      flexShrink: 0,
                    }}
                  >
                    {step.step}
                  </div>

                  <div className={`w-14 h-14 rounded-2xl ${colors.bg} border ${colors.border} flex items-center justify-center mb-5`}>
                    <Icon className={`w-6 h-6 ${colors.icon}`} />
                  </div>

                  <h3 className="text-white font-semibold text-xl mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[#8B8BA7] text-sm leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
