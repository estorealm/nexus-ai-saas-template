"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { PRICING_TIERS } from "@/lib/data";
import { PricingToggle } from "@/components/ui/PricingToggle";
import { cn } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section className="bg-[#111118]/50" style={{ paddingTop: '96px', paddingBottom: '96px' }} id="pricing">
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 48px' }}>
        <div className="text-center mb-10">
          <div className="flex justify-center">
            <SectionHeading
              eyebrow="Simple, Transparent Pricing"
              title={<>Start free. <span className="gradient-text">Scale as you grow.</span></>}
              description="No hidden fees, no task limits that sneak up on you, no complicated add-ons. Just one price for everything your team needs."
            />
          </div>
          <div className="flex justify-center -mt-8 mb-4">
            <PricingToggle isAnnual={isAnnual} onChange={setIsAnnual} />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mt-8 items-start">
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
                style={!tier.popular ? { textAlign: 'left' } : undefined}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-semibold px-5 py-1.5 rounded-full shadow-glow-violet whitespace-nowrap">
                      ⚡ Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-3">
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
                  <p className="text-[#8B8BA7] text-sm mt-3">{tier.description}</p>
                  {isAnnual && !isCustom && (
                    <p className="text-xs text-[#8B8BA7]/70 mt-2">
                      Billed annually · Save ${(Number(tier.price.monthly) - Number(price)) * 12}/year
                    </p>
                  )}
                </div>

                <div className="border-t border-white/[0.08] my-6" />

                <Link
                  href={tier.id === "enterprise" ? "/contact" : "/pricing"}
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
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm text-[#8B8BA7] py-3 border-b border-white/[0.05] last:border-0"
                    >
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
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
