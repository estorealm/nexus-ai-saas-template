import type { Metadata } from "next";
import Link from "next/link";
import { Workflow, Plug, Brain, BarChart3, Users, Shield, Check, ArrowRight } from "lucide-react";
import { FEATURES } from "@/lib/data";
import { CTABanner } from "@/components/sections/CTABanner";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Features — Nexus AI",
  description:
    "Explore all the features that make Nexus the most powerful workflow automation platform for modern teams. Visual builder, 500+ integrations, AI triggers, real-time analytics, and more.",
};

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Workflow, Plug, Brain, BarChart3, Users, Shield,
};

const FEATURE_COLORS = ["violet", "cyan", "pink", "violet", "cyan", "violet"];

const colorMap: Record<string, { bg: string; border: string; icon: string; badge: string }> = {
  violet: { bg: "bg-violet-500/10", border: "border-violet-500/20", icon: "text-violet-400", badge: "bg-violet-500/10 border-violet-500/20 text-violet-300" },
  cyan:   { bg: "bg-cyan-500/10",   border: "border-cyan-500/20",   icon: "text-cyan-400",   badge: "bg-cyan-500/10 border-cyan-500/20 text-cyan-300"   },
  pink:   { bg: "bg-pink-500/10",   border: "border-pink-500/20",   icon: "text-pink-400",   badge: "bg-pink-500/10 border-pink-500/20 text-pink-300"   },
};

export default function FeaturesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 dot-grid-bg opacity-30" />
        <div className="absolute inset-0 hero-glow" />
        <Container className="relative text-center">
          <span className="inline-flex items-center text-violet-400 text-xs font-semibold tracking-widest uppercase mb-5 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20">
            Platform Features
          </span>
          <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 mt-4">
            Powerful features for{" "}
            <span className="gradient-text">modern teams</span>
          </h1>
          <p className="text-xl text-[#8B8BA7] max-w-2xl mx-auto leading-relaxed mb-10">
            Every tool you need to automate workflows, connect your stack, and scale operations without writing a single line of code.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 will-change-transform hover:shadow-glow-violet hover:scale-[1.02] transition-all duration-200"
            >
              Start Free Trial
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-[#8B8BA7] rounded-xl border border-white/[0.12] will-change-transform hover:border-white/25 hover:text-white hover:bg-white/[0.04] transition-all duration-200"
            >
              Talk to Sales
            </Link>
          </div>
        </Container>
      </section>

      {/* Feature deep dives */}
      {FEATURES.map((feature, i) => {
        const Icon = ICON_MAP[feature.icon] || Workflow;
        const isEven = i % 2 === 0;
        const c = colorMap[FEATURE_COLORS[i]];

        return (
          <section
            key={feature.id}
            className={`py-24 lg:py-28 ${i % 2 === 1 ? "bg-[#111118]/50" : ""}`}
            id={feature.id}
          >
            <Container>
              <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${!isEven ? "lg:[&>*:first-child]:order-2" : ""}`}>
                {/* Copy */}
                <div>
                  <div className={`inline-flex items-center gap-2 border rounded-full px-3 py-1 mb-6 text-xs font-semibold ${c.badge}`}>
                    <Icon className="w-3.5 h-3.5" />
                    Feature {String(i + 1).padStart(2, "0")}
                  </div>
                  <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
                    {feature.title}
                  </h2>
                  <p className="text-[#8B8BA7] text-lg leading-relaxed mb-5">
                    {feature.description}
                  </p>
                  <p className="text-[#8B8BA7] leading-relaxed mb-8">
                    Built on our enterprise-grade execution engine with 99.99% uptime guarantees, every feature is backed by real-time monitoring, automatic retry logic, and dedicated support from day one.
                  </p>

                  {feature.bullets && (
                    <ul className="space-y-3 mb-8">
                      {feature.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3">
                          <div className={`w-5 h-5 rounded-full ${c.bg} border ${c.border} flex items-center justify-center shrink-0 mt-0.5`}>
                            <Check className={`w-3 h-3 ${c.icon}`} />
                          </div>
                          <span className="text-[#8B8BA7] text-sm">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <Link
                    href="/pricing"
                    className={`inline-flex items-center gap-2 ${c.icon} font-semibold hover:underline transition-colors`}
                  >
                    Start building with {feature.title}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Visual mockup */}
                <div className="relative">
                  <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8 shadow-glow-violet">
                    <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/[0.08]">
                      <div className={`w-8 h-8 rounded-lg ${c.bg} border ${c.border} flex items-center justify-center`}>
                        <Icon className={`w-4 h-4 ${c.icon}`} />
                      </div>
                      <span className="text-white font-semibold text-sm">{feature.title}</span>
                      <div className="ml-auto flex items-center gap-1.5">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        <span className="text-xs text-green-400">Active</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {(feature.bullets || []).map((bullet, bi) => (
                        <div
                          key={bi}
                          className="flex items-center gap-3 p-3 bg-[#0A0A0F]/60 rounded-xl border border-white/[0.06] hover:border-violet-500/20 transition-colors"
                        >
                          <div className={`w-6 h-6 rounded-lg ${c.bg} flex items-center justify-center shrink-0`}>
                            <Check className={`w-3 h-3 ${c.icon}`} />
                          </div>
                          <span className="text-[#8B8BA7] text-xs">{bullet}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/[0.08] grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-white font-bold text-2xl">99.8%</div>
                        <div className="text-[#8B8BA7] text-xs">Reliability</div>
                      </div>
                      <div className="text-center">
                        <div className="text-white font-bold text-2xl">&lt;50ms</div>
                        <div className="text-[#8B8BA7] text-xs">Avg Latency</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Container>
          </section>
        );
      })}

      {/* Integration teaser */}
      <section className="py-24 bg-[#111118]/50">
        <Container className="text-center">
          <h2 className="text-4xl font-bold text-white leading-tight mb-5">
            Works with the{" "}
            <span className="gradient-text">tools you already use</span>
          </h2>
          <p className="text-[#8B8BA7] text-lg max-w-2xl mx-auto mb-8">
            Nexus connects to 500+ apps out of the box. If we don&apos;t have a native integration, our webhook and API system can connect to anything.
          </p>
          <Link
            href="/integrations"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 will-change-transform hover:shadow-glow-violet transition-all duration-200"
          >
            Browse All Integrations
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
