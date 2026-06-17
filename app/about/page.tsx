import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Zap, Users, Shield, Globe } from "lucide-react";
import { TEAM_MEMBERS, COMPANY_VALUES, COMPANY_STATS, TRUSTED_INVESTORS } from "@/lib/data";
import { CTABanner } from "@/components/sections/CTABanner";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About — Nexus AI",
  description:
    "We're building the future of work automation. Learn about the team, mission, and values behind Nexus AI — the workflow automation platform for modern teams.",
};

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap, Users, Shield, Globe,
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 dot-grid-bg opacity-30" />
        <div className="absolute inset-0 hero-glow" />
        <Container className="relative text-center">
          <span className="inline-flex items-center text-violet-400 text-xs font-semibold tracking-widest uppercase mb-5 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20">
            About Nexus AI
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight mb-6 mt-4">
            We&apos;re building the{" "}
            <span className="gradient-text">future of work</span>
          </h1>
          <p className="text-xl text-[#8B8BA7] max-w-3xl mx-auto leading-relaxed">
            Nexus AI was founded in 2024 with a simple belief: every team deserves the same automation superpowers that used to require an entire engineering department.
          </p>
        </Container>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="space-y-8 text-[#8B8BA7] text-lg leading-relaxed">
            <p>
              It started with frustration. Our founders — Elena and James — had spent years watching smart, capable teams waste hours every week on repetitive tasks: copying data between systems, manually sending the same emails, updating spreadsheets that should update themselves. The tools to fix this existed, but they were built for engineers. Non-technical teams were left behind.
            </p>
            <p>
              They built the first version of Nexus in six weeks. It was scrappy, but it worked. Within three months of launching, they had 200 paying customers and a waitlist of 2,000. The problem was real. The demand was undeniable. So they raised a seed round, assembled a team of engineers and designers who cared deeply about developer experience and product quality, and rebuilt Nexus from the ground up.
            </p>
            <p>
              Today, Nexus powers more than 10,000 teams across 50 countries. We&apos;ve processed over 500 million automated tasks and counting. But our mission hasn&apos;t changed: make automation accessible to every team, regardless of their technical resources. We&apos;re just getting started.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-[#111118]/50">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPANY_STATS.map((stat) => (
              <div key={stat.label} className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8 text-center">
                <div className="text-5xl font-black gradient-text mb-3">{stat.value}</div>
                <div className="text-[#8B8BA7] text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-24">
        <Container>
          <div className="flex justify-center">
            <SectionHeading
              eyebrow="Our Values"
              title="What we believe in"
              description="Four principles that guide every decision we make — from how we write code to how we talk to customers."
            />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
            {COMPANY_VALUES.map((value) => {
              const Icon = ICON_MAP[value.icon] || Zap;
              return (
                <div
                  key={value.title}
                  className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8 transition-all duration-300 hover:border-violet-500/30 hover:bg-white/[0.05]"
                >
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-violet-400" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-3">{value.title}</h3>
                  <p className="text-[#8B8BA7] text-sm leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Team */}
      <section className="py-24 bg-[#111118]/50">
        <Container>
          <div className="flex justify-center">
            <SectionHeading
              eyebrow="The Team"
              title={<>The team building <span className="gradient-text">Nexus</span></>}
              description="Former engineers and designers from Google, Stripe, Figma, and Notion. We're a small team that moves fast and ships things that matter."
            />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8 flex gap-4 items-start transition-all duration-300 hover:border-violet-500/20 hover:bg-white/[0.05]"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${member.avatar_color} flex items-center justify-center text-white font-bold text-base shrink-0`}>
                  {member.initials}
                </div>
                <div>
                  <h3 className="text-white font-semibold">{member.name}</h3>
                  <p className="text-violet-400 text-sm font-medium mb-2">{member.role}</p>
                  <p className="text-[#8B8BA7] text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Investors */}
      <section className="py-24">
        <Container className="text-center">
          <span className="inline-flex items-center text-violet-400 text-xs font-semibold tracking-widest uppercase mb-5 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20">
            Investors
          </span>
          <h2 className="text-4xl font-bold text-white leading-tight mb-4 mt-4">Backed by the best</h2>
          <p className="text-[#8B8BA7] text-lg mb-12 max-w-xl mx-auto">
            We&apos;re proud to be supported by investors who believe in our mission and bring deep expertise in enterprise software.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRUSTED_INVESTORS.map((investor) => (
              <div
                key={investor.name}
                className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 text-center transition-all duration-300 hover:border-violet-500/20"
              >
                <p className="text-white font-bold text-lg mb-1">{investor.name}</p>
                <p className="text-[#8B8BA7] text-sm">{investor.stage}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Hiring */}
      <section className="py-24 bg-[#111118]/50">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-10 border-violet-500/20">
            <h2 className="text-3xl font-bold text-white mb-4">We&apos;re hiring</h2>
            <p className="text-[#8B8BA7] text-lg mb-8">
              We&apos;re a small team building something big. If you want to work on hard problems, ship fast, and help teams around the world automate their work — we&apos;d love to hear from you.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              {[
                { role: "Senior Backend Engineer", team: "Platform" },
                { role: "Product Designer", team: "Product" },
                { role: "Enterprise Account Executive", team: "Sales" },
              ].map((job) => (
                <div key={job.role} className="bg-[#0A0A0F] rounded-xl p-4 border border-white/[0.08] text-left">
                  <p className="text-white font-semibold text-sm">{job.role}</p>
                  <p className="text-[#8B8BA7] text-xs mt-1">{job.team} · Remote</p>
                </div>
              ))}
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 will-change-transform hover:shadow-glow-violet transition-all duration-200"
            >
              View Open Positions
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
