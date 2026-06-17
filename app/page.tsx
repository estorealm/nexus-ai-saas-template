import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { LogoBar } from "@/components/sections/LogoBar";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { TestimonialTicker } from "@/components/sections/TestimonialTicker";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { IntegrationsGrid } from "@/components/sections/IntegrationsGrid";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Nexus AI — Automate Everything. Scale Infinitely.",
  description:
    "The AI-powered workflow automation platform for modern teams. Connect your tools, automate your workflows, and scale your business without writing a single line of code.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LogoBar />
      <FeaturesSection />
      <HowItWorks />
      <TestimonialTicker />
      <TestimonialsSection />
      <PricingSection />
      <IntegrationsGrid />
      <FAQSection />
      <CTABanner />
    </>
  );
}
