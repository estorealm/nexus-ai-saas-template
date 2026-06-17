"use client";

import { useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import {
  Cloud, Megaphone, TrendingUp, Database, Target, Users,
  Mail, Send, Zap, FileText, MessageCircle, Layers,
  Hash, Video, MessageSquare, Phone,
  CreditCard, BookOpen, DollarSign, Activity, RefreshCw,
  HardDrive, Archive, Package, Package2, Table,
  GitBranch, GitMerge, Kanban, Triangle, BarChart2,
  LifeBuoy, Headphones, CheckSquare, Calendar, Globe,
  ShoppingBag, ShoppingCart, AlignLeft, CalendarCheck, Play, PenTool,
} from "lucide-react";
import { INTEGRATIONS, INTEGRATION_CATEGORIES } from "@/lib/data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Cloud, Megaphone, TrendingUp, Database, Target, Users,
  Mail, Send, Zap, FileText, MessageCircle, Layers,
  Hash, Video, MessageSquare, Phone,
  CreditCard, BookOpen, DollarSign, Activity, RefreshCw,
  HardDrive, Archive, Package, Package2, Table,
  GitBranch, GitMerge, Kanban, Triangle, BarChart2,
  LifeBuoy, Headphones, CheckSquare, Calendar, Globe,
  ShoppingBag, ShoppingCart, AlignLeft, CalendarCheck, Play, PenTool,
};

const POPULAR_SPOTLIGHT = [
  { name: "Salesforce", icon: "Cloud", category: "CRM", description: "Automate lead routing, opportunity updates, contact sync, and deal stage transitions across your entire sales pipeline.", badge: "Most Connected" },
  { name: "Slack", icon: "Hash", category: "Communication", description: "Send notifications, create channels, post messages, and route approvals directly into your team's Slack workspace.", badge: "Fan Favorite" },
  { name: "Stripe", icon: "CreditCard", category: "Finance", description: "Trigger workflows on payments, subscription changes, invoices, and failed charges. Full billing automation in one connector.", badge: "Enterprise Ready" },
  { name: "HubSpot", icon: "Megaphone", category: "Marketing", description: "Sync contacts, automate marketing sequences, update deal stages, and trigger workflows based on HubSpot lifecycle events.", badge: "Top Rated" },
  { name: "GitHub", icon: "GitBranch", category: "Dev Tools", description: "Automate pull request reviews, issue creation, release notifications, and CI/CD status updates across your dev workflow.", badge: "Dev Favorite" },
  { name: "Google Drive", icon: "HardDrive", category: "Storage", description: "Automatically organize files, share documents, trigger workflows on uploads, and sync content across your entire organization.", badge: "Universal" },
];

export default function IntegrationsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = INTEGRATIONS.filter((i) => {
    const matchesCategory = activeCategory === "all" || i.category === activeCategory;
    const matchesSearch = i.name.toLowerCase().includes(search.toLowerCase()) || i.category.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 dot-grid-bg opacity-30" />
        <div className="absolute inset-0 hero-glow" />
        <Container className="relative text-center">
          <span className="inline-flex items-center text-cyan-400 text-xs font-semibold tracking-widest uppercase mb-5 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20">
            500+ Native Integrations
          </span>
          <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 mt-4">
            Connect{" "}
            <span className="gradient-text">everything you use</span>
          </h1>
          <p className="text-xl text-[#8B8BA7] max-w-2xl mx-auto leading-relaxed mb-10">
            From CRM to communication, finance to dev tools — Nexus connects your entire stack with zero custom code.
          </p>

          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B8BA7]" />
            <input
              type="text"
              placeholder="Search integrations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#111118] border border-white/[0.08] rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-[#8B8BA7] focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all"
            />
          </div>
        </Container>
      </section>

      {/* Filters + Grid */}
      <section className="py-24">
        <Container>
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {INTEGRATION_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                  activeCategory === cat.id
                    ? "bg-violet-600 text-white shadow-glow-violet"
                    : "bg-white/[0.03] border border-white/[0.08] text-[#8B8BA7] hover:text-white hover:border-violet-500/20"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <p className="text-[#8B8BA7] text-sm mb-6">
            Showing <span className="text-white font-medium">{filtered.length}</span> integrations
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filtered.map((integration) => {
              const Icon = ICON_MAP[integration.icon] || Cloud;
              return (
                <div
                  key={integration.id}
                  className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-4 flex flex-col items-center gap-3 group hover:border-violet-500/30 hover:-translate-y-0.5 will-change-transform transition-all duration-300 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center group-hover:bg-violet-500/20 transition-colors">
                    <Icon className="w-6 h-6 text-violet-400" />
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-semibold text-white leading-tight">{integration.name}</p>
                    <p className="text-[10px] text-[#8B8BA7] mt-1">{integration.category}</p>
                  </div>
                  {integration.popular && (
                    <span className="text-[9px] bg-violet-500/10 border border-violet-500/20 text-violet-400 px-2 py-0.5 rounded-full font-semibold">
                      Popular
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Popular spotlight */}
      <section className="py-24 bg-[#111118]/50">
        <Container>
          <div className="flex justify-center">
            <SectionHeading
              eyebrow="Popular Integrations"
              title={<>Most popular <span className="gradient-text">integrations</span></>}
              description="These six connectors power the majority of automations across the Nexus platform. Here's what you can do with each one."
            />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
            {POPULAR_SPOTLIGHT.map((app) => {
              const Icon = ICON_MAP[app.icon] || Cloud;
              return (
                <div
                  key={app.name}
                  className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8 hover:border-violet-500/30 hover:-translate-y-0.5 will-change-transform transition-all duration-300"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-violet-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold">{app.name}</h3>
                      <span className="text-xs text-violet-300 bg-violet-500/10 border border-violet-500/20 px-2 py-0.5 rounded-full">
                        {app.badge}
                      </span>
                    </div>
                  </div>
                  <p className="text-[#8B8BA7] text-sm leading-relaxed mb-4">{app.description}</p>
                  <div className="flex items-center gap-2 text-violet-400 text-sm font-semibold group cursor-pointer">
                    <span>View documentation</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Request integration */}
      <section className="py-24">
        <div className="max-w-2xl mx-auto px-6 lg:px-12">
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-10 text-center">
            <div className="w-16 h-16 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mx-auto mb-6">
              <ArrowRight className="w-7 h-7 text-violet-400" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Don&apos;t see your tool?</h2>
            <p className="text-[#8B8BA7] leading-relaxed mb-8">
              We add new integrations every week based on customer requests. Tell us what you need and we&apos;ll prioritize it.
            </p>
            <form className="space-y-4 text-left" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-[#8B8BA7] mb-2">Integration name</label>
                <input
                  type="text"
                  placeholder="e.g. Intercom, Notion, Asana"
                  className="w-full bg-[#0A0A0F] border border-white/[0.08] rounded-xl py-3 px-4 text-white placeholder:text-[#8B8BA7] focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#8B8BA7] mb-2">Your use case</label>
                <textarea
                  rows={3}
                  placeholder="What would you automate with this integration?"
                  className="w-full bg-[#0A0A0F] border border-white/[0.08] rounded-xl py-3 px-4 text-white placeholder:text-[#8B8BA7] focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-500 hover:shadow-glow-violet hover:scale-[1.01] will-change-transform transition-all duration-200"
              >
                Request Integration
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
