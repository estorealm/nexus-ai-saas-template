"use client";

const inputClass = "w-full bg-[#0A0A0F] border border-white/[0.08] rounded-xl py-3.5 px-4 text-white placeholder:text-[#8B8BA7] focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all";
const labelClass = "block text-sm font-medium text-[#8B8BA7] mb-2";

export function ContactForm() {
  return (
    <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>First name</label>
          <input type="text" required placeholder="Jane" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Last name</label>
          <input type="text" required placeholder="Smith" className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass}>Work email</label>
        <input type="email" required placeholder="jane@company.com" className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>Company name</label>
        <input type="text" placeholder="Acme Corp" className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>Team size</label>
        <select className={inputClass + " appearance-none"}>
          <option value="">Select team size</option>
          <option>1–10 people</option>
          <option>11–50 people</option>
          <option>51–200 people</option>
          <option>201–1000 people</option>
          <option>1000+ people</option>
        </select>
      </div>

      <div>
        <label className={labelClass}>How can we help?</label>
        <textarea
          rows={5}
          required
          placeholder="Tell us what you're trying to automate, or ask us anything..."
          className={inputClass + " resize-none"}
        />
      </div>

      <div>
        <label className={labelClass}>How did you hear about us?</label>
        <select className={inputClass + " appearance-none"}>
          <option value="">Select an option</option>
          <option>Google Search</option>
          <option>Twitter / X</option>
          <option>LinkedIn</option>
          <option>Colleague or friend</option>
          <option>Blog or article</option>
          <option>Product Hunt</option>
          <option>Other</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full py-4 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-500 hover:shadow-glow-violet hover:scale-[1.01] will-change-transform transition-all duration-200 text-base"
      >
        Send Message
      </button>
      <p className="text-[#8B8BA7] text-xs text-center">
        We typically respond within 4 business hours.
      </p>
    </form>
  );
}
