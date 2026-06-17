# Nexus AI — SaaS Landing Page Template

**Automate Everything. Scale Infinitely.**

A complete, production-ready, dark-mode AI SaaS website template built with Next.js 16, TypeScript, and Tailwind CSS v3. Designed for AI automation platforms, workflow tools, and modern SaaS products.

---

## Overview

Nexus is an 8-page premium template with glassmorphism design, animated SVG workflow diagrams, infinite marquee testimonial ticker, interactive pricing toggle, integration grid with 48 apps, full blog system, changelog, and enterprise-grade design.

**Price:** $99 (Standard) / $149 (Extended)  
**Demo:** https://nexus-ai-saas-template-orpin.vercel.app  
**Support:** estorealm@gmail.com

---

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Full landing page with hero, features, pricing, integrations, testimonials, FAQ |
| Features | `/features` | Deep-dive into all 6 platform features with UI mockups |
| Pricing | `/pricing` | Tiers, comparison table, annual toggle, enterprise section |
| Integrations | `/integrations` | 48 integration cards with search + category filter |
| Blog | `/blog` | 6 fully written posts with category filter |
| Blog Post | `/blog/[slug]` | Full article page with 800+ word article |
| About | `/about` | Team, story, values, investors, stats |
| Changelog | `/changelog` | 6 versioned product update entries |
| Contact | `/contact` | Full form, support hours, enterprise CTA |

---

## Tech Stack

- **Next.js 16** with App Router
- **TypeScript** (strict mode)
- **Tailwind CSS v3** with full custom design system
- **Lucide React** for icons
- **next/font** for Inter typeface
- **Framer Motion** (installed, ready to use)

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 3. Build for production

```bash
npm run build
npm start
```

### 4. Deploy to Vercel

Push to GitHub and import at [vercel.com](https://vercel.com). Zero configuration needed.

---

## Customization Guide

### Brand & Copy

All content lives in **`lib/data.ts`**. To rebrand:

1. Update `NAV_ITEMS` for navigation links
2. Update `FEATURES`, `PRICING_TIERS`, `TESTIMONIALS` with your own content
3. Update `INTEGRATIONS` for your integration catalog
4. Update `BLOG_POSTS` with your articles
5. Update `TEAM_MEMBERS` and `COMPANY_VALUES` for the About page

### Colors

The design system is defined in `tailwind.config.js` and `app/globals.css`.

```js
// tailwind.config.js — change primary color
colors: {
  violet: { DEFAULT: "#YOUR_HEX", 500: "#YOUR_HEX" }
}
```

```css
/* globals.css — update CSS variables */
:root {
  --violet: #YOUR_HEX;
}
```

### Typography

Font is Inter via `next/font` in `app/layout.tsx`. Replace with any Google Font.

### Logo

Replace the `Zap` icon in `Navbar.tsx` and `Footer.tsx` with your own SVG.

---

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| `background` | `#0A0A0F` | Page background |
| `surface` | `#111118` | Card backgrounds |
| `border-subtle` | `rgba(255,255,255,0.08)` | Borders |
| `text-primary` | `#F8F8FF` | Headings |
| `text-muted` | `#8B8BA7` | Body text |
| `violet` | `#6C47FF` | Primary color |
| `cyan` | `#00D4FF` | Accent |
| `pink` | `#FF47A3` | Secondary accent |

### Utility Classes

```html
<span class="gradient-text">Gradient text</span>
<div class="glass-card rounded-card p-6">Glass card</div>
<div class="dot-grid-bg">Dot pattern background</div>
<div class="animate-marquee">Infinite scroll</div>
```

---

## File Structure

```
app/
  layout.tsx              Root layout with Navbar + Footer
  page.tsx                Home page
  features/page.tsx       Features page
  pricing/page.tsx        Pricing page
  integrations/page.tsx   Integrations page
  blog/page.tsx           Blog listing
  blog/[slug]/page.tsx    Blog post
  about/page.tsx          About page
  changelog/page.tsx      Changelog
  contact/page.tsx        Contact page

components/
  layout/Navbar.tsx       Sticky glassmorphism navbar
  layout/Footer.tsx       4-column footer
  ui/Button.tsx           Gradient + ghost variants
  ui/Card.tsx             Glassmorphism card
  ui/Badge.tsx            Status badges
  ui/Accordion.tsx        FAQ accordion
  ui/PricingToggle.tsx    Monthly/annual switch
  sections/               All major page sections
  blog/BlogCard.tsx       Blog post card

lib/
  data.ts                 All content centralized here
  utils.ts                Utility functions

types/index.ts            TypeScript interfaces
tailwind.config.js        Design system + animations
estorealm.config.js       Template metadata
```

---

## License

See `LICENSE.txt` for full terms.

- **Standard ($99):** One end product
- **Extended ($149):** One client project

---

## Support

**Email:** estorealm@gmail.com  
**Response:** Within 48 hours on business days

---

*Built by [Estorealm](https://estorealm.gumroad.com)*
