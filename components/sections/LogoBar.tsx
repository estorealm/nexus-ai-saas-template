import { LOGO_BAR_COMPANIES } from "@/lib/data";

export function LogoBar() {
  return (
    <section className="border-t border-b border-white/[0.06]" style={{ paddingTop: '32px', paddingBottom: '32px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 48px' }}>
        <p className="text-center text-[#8B8BA7]/50 text-xs tracking-[0.2em] uppercase mb-8">
          Trusted by teams at
        </p>
        <div className="flex items-center justify-center gap-10 md:gap-16 flex-wrap">
          {LOGO_BAR_COMPANIES.map((company) => (
            <span
              key={company}
              className="text-[#8B8BA7]/60 text-sm font-semibold tracking-wider hover:text-[#8B8BA7] transition-colors duration-200 select-none"
            >
              {company}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
