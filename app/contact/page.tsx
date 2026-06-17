import type { Metadata } from "next";
import { Mail, Clock, BookOpen, Activity, ArrowRight, MessageSquare, Phone } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact — Nexus AI",
  description:
    "Get in touch with the Nexus AI team. We typically respond within 4 hours during business hours. Let's talk automation.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 dot-grid-bg opacity-30" />
        <div className="absolute inset-0 hero-glow" />
        <Container className="relative text-center">
          <span className="inline-flex items-center text-violet-400 text-xs font-semibold tracking-widest uppercase mb-5 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20">
            We respond fast
          </span>
          <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 mt-4">
            Let&apos;s talk{" "}
            <span className="gradient-text">automation</span>
          </h1>
          <p className="text-xl text-[#8B8BA7] max-w-2xl mx-auto leading-relaxed">
            Whether you have a question, need a demo, or want to talk enterprise — we&apos;re here and we respond fast.
          </p>
        </Container>
      </section>

      {/* Two columns */}
      <section className="pt-24 pb-28">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact form */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Send us a message</h2>
              <ContactForm />
            </div>

            {/* Contact info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white">Get in touch</h2>
              <div className="space-y-4">
                {[
                  { icon: Mail, label: "Email", value: "hello@nexus-ai.com", href: "mailto:hello@nexus-ai.com" },
                  { icon: MessageSquare, label: "Support chat", value: "Available in your dashboard", href: "#" },
                  { icon: Phone, label: "Enterprise direct line", value: "Schedule a call with sales", href: "#" },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-start gap-4 p-4 bg-white/[0.03] border border-white/[0.08] rounded-xl hover:border-violet-500/20 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-violet-400" />
                    </div>
                    <div>
                      <p className="text-[#8B8BA7] text-xs font-medium uppercase tracking-wider mb-0.5">{label}</p>
                      <p className="text-white font-semibold group-hover:text-violet-300 transition-colors">{value}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Support hours */}
              <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-violet-400" />
                  <h3 className="text-white font-bold">Support hours</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#8B8BA7]">Monday – Friday</span>
                    <span className="text-white font-medium">9 AM – 9 PM PST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8B8BA7]">Saturday</span>
                    <span className="text-white font-medium">10 AM – 6 PM PST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8B8BA7]">Sunday</span>
                    <span className="text-[#8B8BA7]">Limited coverage</span>
                  </div>
                  <div className="pt-3 mt-3 border-t border-white/[0.06]">
                    <p className="text-xs text-[#8B8BA7]">Enterprise customers have access to 24/7 emergency support.</p>
                  </div>
                </div>
              </div>

              {/* Helpful links */}
              <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6">
                <h3 className="text-white font-bold mb-4">Helpful resources</h3>
                <div className="space-y-3">
                  {[
                    { icon: BookOpen, label: "Documentation", desc: "Guides, tutorials, and API reference" },
                    { icon: Activity, label: "Status page", desc: "Real-time platform uptime" },
                  ].map(({ icon: Icon, label, desc }) => (
                    <a key={label} href="#" className="flex items-center gap-3 text-[#8B8BA7] hover:text-white transition-colors group">
                      <Icon className="w-4 h-4 text-violet-400 shrink-0" />
                      <div>
                        <span className="text-sm font-medium group-hover:text-violet-300 transition-colors">{label}</span>
                        <p className="text-xs text-[#8B8BA7]">{desc}</p>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl overflow-hidden">
                <div className="h-48 bg-[#111118] flex items-center justify-center relative">
                  <div className="absolute inset-0 dot-grid-bg opacity-50" />
                  <div className="relative text-center">
                    <div className="w-10 h-10 rounded-full bg-violet-500 flex items-center justify-center mx-auto mb-3 shadow-glow-violet">
                      <span className="text-white text-lg">📍</span>
                    </div>
                    <p className="text-white font-semibold">Nexus AI HQ</p>
                    <p className="text-[#8B8BA7] text-sm">San Francisco, CA 94105</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Enterprise */}
      <section className="py-24 bg-[#111118]/50">
        <Container>
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-10 lg:p-16 text-center border-violet-500/20">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-4xl font-bold text-white mb-4">Need Enterprise pricing?</h2>
              <p className="text-[#8B8BA7] text-lg leading-relaxed mb-8">
                Our Enterprise team works with companies that have custom requirements — unique integrations, dedicated infrastructure, compliance needs, or team sizes over 100. Let&apos;s build something together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:enterprise@nexus-ai.com"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 hover:shadow-glow-violet transition-all duration-200"
                >
                  Contact Enterprise Sales
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-white rounded-xl border border-white/[0.12] hover:border-violet-500/40 hover:bg-violet-500/5 transition-all"
                >
                  Schedule a Demo
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
