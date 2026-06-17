"use client";

import Link from "next/link";
import { Play, ArrowRight } from "lucide-react";
import { WorkflowDiagram } from "@/components/sections/WorkflowDiagram";

export function HeroSection() {
  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '96px',
        paddingBottom: '96px',
        position: 'relative',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at 30% 50%, rgba(108,71,255,0.15) 0%, transparent 60%)',
      }}
    >
      {/* Background */}
      <div className="absolute inset-0 dot-grid-bg opacity-40" />
      <div className="absolute inset-0 hero-glow" />
      <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-violet-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full py-20 lg:py-0 px-6 lg:px-12" style={{ maxWidth: '1280px', marginLeft: 'auto', marginRight: 'auto' }}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column */}
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              <span className="text-sm text-violet-300 font-medium">
                Trusted by 10,000+ teams worldwide
              </span>
            </div>

            {/* H1 */}
            <h1
              style={{
                fontSize: 'clamp(48px, 8vw, 96px)',
                fontWeight: 900,
                lineHeight: 0.95,
                letterSpacing: '-0.02em',
                color: '#F8F8FF',
                marginBottom: '24px',
              }}
            >
              <span className="block">Automate</span>
              <span className="block">Everything.</span>
              <span className="block bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Scale Infinitely.
              </span>
            </h1>

            {/* Subheadline */}
            <p
              style={{
                fontSize: '18px',
                color: '#8B8BA7',
                maxWidth: '480px',
                lineHeight: 1.7,
                marginBottom: '40px',
              }}
            >
              Connect your tools, automate your workflows, and grow your business without writing a single line of code.
            </p>

            {/* CTAs */}
            <div className="flex items-center gap-4 flex-wrap mb-12">
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-semibold text-white rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 will-change-transform hover:shadow-glow-violet hover:scale-[1.02] transition-all duration-200"
              >
                Start Free — No Credit Card
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button className="inline-flex items-center justify-center gap-3 px-7 py-4 text-base font-medium text-[#8B8BA7] rounded-xl border border-white/[0.12] will-change-transform hover:border-white/25 hover:text-white hover:bg-white/[0.04] transition-all duration-200">
                <span className="w-8 h-8 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center shrink-0">
                  <Play className="w-3 h-3 text-violet-300 fill-violet-300 ml-0.5" />
                </span>
                Watch Demo
              </button>
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-8 flex-wrap">
              {[
                { label: "10K+ Teams", color: "bg-violet-400" },
                { label: "500M+ Tasks Automated", color: "bg-cyan-400" },
                { label: "99.9% Uptime", color: "bg-pink-400" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-2 text-sm text-[#8B8BA7]">
                  <span className={`w-2 h-2 rounded-full ${stat.color} inline-block animate-pulse`} />
                  {stat.label}
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="relative flex items-center justify-center lg:justify-end will-change-transform">
            <WorkflowDiagram />
          </div>
        </div>
      </div>
    </section>
  );
}
