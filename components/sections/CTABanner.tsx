import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTABanner() {
  return (
    <section style={{ paddingTop: '96px', paddingBottom: '96px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 48px' }}>
        <div className="relative overflow-hidden rounded-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-violet-500 to-cyan-500" />
          <div className="absolute inset-0 dot-grid-bg opacity-20" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/[0.06] rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/[0.06] rounded-full blur-3xl pointer-events-none" />

          <div className="relative px-8 py-20 lg:py-24 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">
              Ready to automate your business?
            </h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Join 10,000+ teams already saving hours every week with Nexus. Start your free trial today — no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-violet-600 bg-white rounded-xl will-change-transform hover:bg-white/95 hover:scale-[1.02] transition-all duration-200 shadow-lg"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white border border-white/30 rounded-xl hover:bg-white/10 transition-all duration-200"
              >
                Talk to Sales
              </Link>
            </div>
            <p className="text-white/60 text-sm mt-8">
              14-day free trial · No credit card required · Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
