import type { Metadata } from "next";
import { CHANGELOG_ENTRIES } from "@/lib/data";
import { Badge } from "@/components/ui/Badge";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Changelog — Nexus AI",
  description:
    "Every update, improvement, and fix we ship to the Nexus platform. We move fast and ship often — here's the complete history.",
};

const TYPE_MAP = {
  New: "new",
  Improved: "improved",
  Fixed: "fixed",
} as const;

export default function ChangelogPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 dot-grid-bg opacity-30" />
        <div className="absolute inset-0 hero-glow" />
        <Container className="relative text-center">
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm text-violet-300 font-medium">Always Shipping</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            What&apos;s new in{" "}
            <span className="gradient-text">Nexus AI</span>
          </h1>
          <p className="text-xl text-[#8B8BA7] max-w-2xl mx-auto leading-relaxed">
            Every update we ship, every bug we fix, every feature we launch. We move fast — here&apos;s the complete history.
          </p>
        </Container>
      </section>

      {/* Timeline */}
      <section className="pt-24 pb-28">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-white/[0.06] to-transparent hidden sm:block" />

            <div className="space-y-12">
              {CHANGELOG_ENTRIES.map((entry, i) => (
                <div key={entry.version} className="relative sm:pl-20">
                  <div className="hidden sm:flex absolute left-0 top-1 w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 items-center justify-center text-white font-bold text-xs shadow-glow-violet shrink-0">
                    {entry.version}
                  </div>

                  <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="sm:hidden text-xs font-bold text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2.5 py-1 rounded-lg">
                        {entry.version}
                      </span>
                      <span className="text-[#8B8BA7] text-sm">{entry.date}</span>
                      {i === 0 && (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400">
                          Latest
                        </span>
                      )}
                    </div>

                    <h2 className="text-white font-bold text-2xl mb-6">{entry.headline}</h2>

                    <ul className="space-y-4">
                      {entry.changes.map((change, ci) => (
                        <li key={ci} className="flex items-start gap-3">
                          <Badge variant={TYPE_MAP[change.type]} className="shrink-0 mt-0.5">
                            {change.type}
                          </Badge>
                          <span className="text-[#8B8BA7] text-sm leading-relaxed">{change.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 text-center bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8">
            <h3 className="text-white font-bold text-xl mb-3">Want to know what&apos;s coming next?</h3>
            <p className="text-[#8B8BA7] mb-6">
              Our public roadmap shows everything we&apos;re working on. Vote on features, add ideas, and follow along as we build.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 hover:shadow-glow-violet transition-all duration-200"
            >
              View Public Roadmap
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
