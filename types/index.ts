export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  bullets?: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  price: { monthly: number | string; annual: number | string };
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  initials: string;
  avatar_color: string;
}

export interface Integration {
  id: string;
  name: string;
  category: string;
  icon: string;
  description?: string;
  popular?: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: {
    name: string;
    initials: string;
    role: string;
  };
  content?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  avatar_color: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  headline: string;
  changes: {
    type: "New" | "Improved" | "Fixed";
    text: string;
  }[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface CompanyValue {
  icon: string;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface IntegrationCategory {
  id: string;
  label: string;
}
