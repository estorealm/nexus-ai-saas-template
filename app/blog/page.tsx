"use client";

import { useState } from "react";
import { BLOG_POSTS } from "@/lib/data";
import { BlogCard } from "@/components/blog/BlogCard";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Tutorials", "Case Studies", "Product", "Industry"];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? BLOG_POSTS
    : BLOG_POSTS.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 dot-grid-bg opacity-30" />
        <div className="absolute inset-0 hero-glow" />
        <Container className="relative text-center">
          <span className="inline-flex items-center text-violet-400 text-xs font-semibold tracking-widest uppercase mb-5 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20">
            Nexus Blog
          </span>
          <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 mt-4">
            Insights on{" "}
            <span className="gradient-text">automation & AI</span>
          </h1>
          <p className="text-xl text-[#8B8BA7] max-w-2xl mx-auto leading-relaxed">
            Case studies, tutorials, product updates, and deep dives into the future of work automation.
          </p>
        </Container>
      </section>

      {/* Filter + Grid */}
      <section className="pb-24">
        <Container>
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                  activeCategory === cat
                    ? "bg-violet-600 text-white shadow-glow-violet"
                    : "bg-white/[0.03] border border-white/[0.08] text-[#8B8BA7] hover:text-white hover:border-violet-500/20"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </Container>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-[#111118]/50">
        <div className="max-w-2xl mx-auto px-6 lg:px-12 text-center">
          <span className="inline-flex items-center text-violet-400 text-xs font-semibold tracking-widest uppercase mb-5 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20">
            Newsletter
          </span>
          <h2 className="text-3xl font-bold text-white mb-4 mt-4">
            Stay ahead of the automation curve
          </h2>
          <p className="text-[#8B8BA7] leading-relaxed mb-8">
            Weekly insights on AI automation, workflow best practices, and product updates. Join 14,000+ subscribers.
          </p>
          <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-[#0A0A0F] border border-white/[0.08] rounded-xl py-3.5 px-5 text-white placeholder:text-[#8B8BA7] focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all"
            />
            <button
              type="submit"
              className="px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-500 hover:shadow-glow-violet hover:scale-[1.02] will-change-transform transition-all duration-200 whitespace-nowrap"
            >
              Subscribe Free
            </button>
          </form>
          <p className="text-[#8B8BA7] text-xs mt-4">No spam. Unsubscribe anytime.</p>
        </div>
      </section>
    </>
  );
}
