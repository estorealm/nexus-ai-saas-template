import { Accordion } from "@/components/ui/Accordion";
import { HOME_FAQ } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

export function FAQSection() {
  return (
    <section style={{ paddingTop: '96px', paddingBottom: '96px' }} id="faq">
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '0 48px' }}>
        <div className="flex justify-center">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Frequently asked <span className="gradient-text">questions</span>
              </>
            }
          />
        </div>
        <p className="text-center text-[#8B8BA7] text-base mb-12 -mt-8">
          Can&apos;t find what you&apos;re looking for? Email us at{" "}
          <a href="mailto:hello@nexus-ai.com" className="text-violet-400 hover:text-violet-300 transition-colors">
            hello@nexus-ai.com
          </a>
        </p>
        <Accordion items={HOME_FAQ} />
      </div>
    </section>
  );
}
