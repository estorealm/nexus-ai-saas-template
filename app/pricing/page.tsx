"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, X, ArrowRight } from "lucide-react";
import { PRICING_TIERS, PRICING_FAQ } from "@/lib/data";
import { PricingToggle } from "@/components/ui/PricingToggle";
import { Accordion } from "@/components/ui/Accordion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const COMPARISON_FEATURES = [
  { label: "Active workflows",       starter: "5",         pro: "Unlimited", enterprise: "Unlimited"       },
  { label: "Tasks per month",        starter: "10,000",    pro: "500,000",   enterprise: "Unlimited"       },
  { label: "Integrations",           starter: "50",        pro: "500+",      enterprise: "500+ + custom"   },
  { label: "Team workspaces",        starter: "1",         pro: "5",         enterprise: "Unlimited"       },
  { label: "Version history",        starter: "7 days",    pro: "90 days",   enterprise: "Unlimited"       },
  { label: "Analytics & reporting",  starter: "Basic",     pro: "Advanced",  enterprise: "Custom"          },
  { label: "Support",                starter: "Email (48h)", pro: "Priority (4h)", enterprise: "Dedicated CSM" },
  { label: "AI workflow suggestions",    starter: false, pro: true,  enterprise: true  },
  { label: "Custom webhook endpoints",   starter: false, pro: true,  enterprise: true  },
  { label: "SSO / SAML",                 starter: false, pro: false, enterprise: true  },
  { label: "SCIM provisioning",          starter: false, pro: false, enterprise: true  },
  { label: "SOC2 compliance docs",       starter: false, pro: false, enterprise: true  },
  { label: "Custom data residency",      starter: false, pro: false, enterprise: true  },
  { label: "On-premise deployment",      starter: false, pro: false, enterprise: true  },
  { label: "SLA guarantee",             starter: "99.9%", pro: "99.95%", enterprise: "99.99%" },
];

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 dot-grid-bg opacity-30" />
        <div className="absolute inset-0 hero-glow" />
        <Container className="relative text-center">
          <span className="inline-flex items-center text-violet-400 text-xs font-semibold tracking-widest uppercase mb-5 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20">
            Simple, Transparent Pricing
          </span>
          <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 mt-4">
            Start free.{" "}
            <span className="gradient-text">Scale as you grow.</span>
          </h1>
          <p className="text-xl text-[#8B8BA7] max-w-2xl mx-auto mb-10 leading-relaxed">
            No hidden fees. No task traps. No upsell surprises. One plan for everything your team needs to automate at scale.
          </p>
          <div className="flex justify-center">
            <PricingToggle isAnnual={isAnnual} onChange={setIsAnnual} />
          </div>
        </Container>
      </section>

      {/* Pricing tiers */}
      <section className="pb-24">
        <Container>
          <div className="grid lg:grid-cols-3 gap-6 items-start">
            {PRICING_TIERS.map((tier) => {
              const price = isAnnual ? tier.price.annual : tier.price.monthly;
              const isCustom = typeof price === "string";

              return (
                <div
                  key={tier.id}
                  className={cn(
                    "relative rounded-2xl p-8 flex flex-col transition-all duration-300",
                    tier.popular
                      ? "bg-violet-500/[0.06] border border-violet-500/40 shadow-glow-violet"
                      : "bg-white/[0.03] border border-white/[0.08] hover:border-violet-500/20"
                  )}
                >
                  {tier.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-semibold px-5 py-1.5 rounded-full shadow-glow-violet whitespace-nowrap">
                        ⚡ Most Popular
                      </span>
                    </div>
                  )}

                  <p className="text-[#8B8BA7] text-xs font-semibold uppercase tracking-wider mb-4">
                    {tier.name}
                  </p>

                  {isCustom ? (
                    <span className="text-5xl font-black text-white">Custom</span>
                  ) : (
                    <div className="flex items-end gap-1">
                      <span className="text-xl font-bold text-[#8B8BA7] self-start mt-2">$</span>
                      <span className="text-5xl font-black text-white">{price}</span>
                      <span className="text-[#8B8BA7] text-sm mb-2">/mo</span>
                    </div>
                  )}
                  <p className="text-[#8B8BA7] text-sm mt-3 mb-3">{tier.description}</p>
                  {isAnnual && !isCustom && (
                    <p className="text-xs text-[#8B8BA7]/70">
                      Billed annually · Save ${(Number(tier.price.monthly) - Number(price)) * 12}/year
                    </p>
                  )}

                  <div className="border-t border-white/[0.08] my-6" />

                  <Link
                    href={tier.id === "enterprise" ? "/contact" : "#"}
                    className={cn(
                      "block text-center py-3 px-6 rounded-xl font-semibold text-sm mb-6 transition-all duration-200 will-change-transform",
                      tier.popular
                        ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:shadow-glow-violet hover:scale-[1.02]"
                        : "border border-white/[0.12] text-white hover:border-violet-500/40 hover:bg-violet-500/5"
                    )}
                  >
                    {tier.cta}
                  </Link>

                  <ul className="flex-1 space-y-0">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm text-[#8B8BA7] py-3 border-b border-white/[0.05] last:border-0">
                        <Check className="w-4 h-4 text-violet-400 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <p className="text-center text-[#8B8BA7] text-sm mt-10">
            All plans include a 14-day free trial of Pro features. No credit card required.
          </p>
        </Container>
      </section>

      {/* Comparison table */}
      <section className="py-24 bg-[#111118]/50">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white leading-tight mb-4">Compare all features</h2>
            <p className="text-[#8B8BA7] text-lg">Everything side by side so you can choose with confidence.</p>
          </div>

          <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl overflow-hidden">
            <div className="grid grid-cols-4 bg-[#111118] border-b border-white/[0.08]">
              <div className="p-4 text-[#8B8BA7] text-sm font-medium">Feature</div>
              {PRICING_TIERS.map((tier) => (
                <div key={tier.id} className="p-4 text-center">
                  <span className={cn("font-bold text-sm", tier.popular ? "text-violet-400" : "text-white")}>
                    {tier.name}
                  </span>
                </div>
              ))}
            </div>

            {COMPARISON_FEATURES.map((feature, i) => (
              <div
                key={feature.label}
                className={cn("grid grid-cols-4 border-b border-white/[0.05] last:border-0", i % 2 === 1 ? "bg-white/[0.015]" : "")}
              >
                <div className="p-4 text-[#8B8BA7] text-sm">{feature.label}</div>
                {(["starter", "pro", "enterprise"] as const).map((tier) => {
                  const val = feature[tier];
                  return (
                    <div key={tier} className="p-4 text-center">
                      {typeof val === "boolean" ? (
                        val ? (
                          <Check className="w-4 h-4 text-green-400 mx-auto" />
                        ) : (
                          <X className="w-4 h-4 text-[#8B8BA7]/40 mx-auto" />
                        )
                      ) : (
                        <span className="text-white text-sm">{val}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise */}
      <section className="py-24">
        <Container>
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-10 lg:p-16 border-violet-500/20 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="flex-1">
              <span className="inline-flex items-center text-violet-400 text-xs font-semibold tracking-widest uppercase mb-5 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20">
                Enterprise
              </span>
              <h2 className="text-4xl font-bold text-white leading-tight mb-4 mt-4">
                Need something custom?
              </h2>
              <p className="text-[#8B8BA7] text-lg leading-relaxed mb-6">
                Our Enterprise plan is built for large organizations with complex requirements. We offer custom task volumes, dedicated infrastructure, white-glove onboarding, and SLAs that go beyond what&apos;s listed.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Dedicated infrastructure and VPC deployment",
                  "Custom integrations built by our engineering team",
                  "Quarterly business reviews with your CSM",
                  "99.99% uptime SLA with financial credits",
                  "HIPAA and FedRAMP compliance available",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[#8B8BA7] text-sm">
                    <Check className="w-4 h-4 text-violet-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 will-change-transform hover:shadow-glow-violet transition-all duration-200"
              >
                Talk to Enterprise Sales
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:w-80 bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 shrink-0">
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>
              <blockquote className="text-[#8B8BA7] text-sm leading-relaxed mb-5 italic">
                &ldquo;We evaluated 6 automation platforms before choosing Nexus Enterprise. The ROI in quarter one alone covered the annual contract. Our CFO was shocked.&rdquo;
              </blockquote>
              <div className="flex items-center gap-3 pt-4 border-t border-white/[0.08]">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
                  RT
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Rachel Torres</p>
                  <p className="text-[#8B8BA7]/70 text-xs">VP Operations · Cascade Corp</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[#111118]/50">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="flex justify-center">
            <SectionHeading
              eyebrow="FAQ"
              title={<>Pricing <span className="gradient-text">FAQ</span></>}
              description="Answers to every pricing question we've ever been asked."
            />
          </div>
          <Accordion items={PRICING_FAQ} />
        </div>
      </section>
    </>
  );
}
