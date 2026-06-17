import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Calendar, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data";
import Container from "@/components/ui/Container";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-12 overflow-hidden">
        <div className="absolute inset-0 dot-grid-bg opacity-20" />
        <div className="absolute inset-0 hero-glow" />
        <div className="max-w-4xl mx-auto px-6 lg:px-12 relative">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[#8B8BA7] hover:text-white transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Blog
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-xs font-semibold px-3 py-1 rounded-full border bg-violet-500/10 border-violet-500/20 text-violet-300">
              {post.category}
            </span>
            <div className="flex items-center gap-1.5 text-[#8B8BA7] text-xs">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </div>
            <div className="flex items-center gap-1.5 text-[#8B8BA7] text-xs">
              <Calendar className="w-3.5 h-3.5" />
              {post.date}
            </div>
          </div>

          <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-8">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 pb-8 border-b border-white/[0.08]">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-bold text-base shrink-0">
              {post.author.initials}
            </div>
            <div>
              <p className="text-white font-semibold">{post.author.name}</p>
              <p className="text-[#8B8BA7] text-sm">{post.author.role} · Nexus AI</p>
            </div>
          </div>
        </div>
      </section>

      {/* Article */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          {post.content ? (
            <div className="prose prose-invert max-w-none">
              {post.content.split("\n\n").map((block, i) => {
                if (block.startsWith("# ")) return null;
                if (block.startsWith("## ")) {
                  return (
                    <h2 key={i} className="text-2xl lg:text-3xl font-bold text-white mt-12 mb-5">
                      {block.replace("## ", "")}
                    </h2>
                  );
                }
                if (block.startsWith("**Step ")) {
                  return (
                    <p key={i} className="text-[#8B8BA7] leading-relaxed mb-5">
                      <strong className="text-white">{block.match(/\*\*(.*?)\*\*/)?.[1]}</strong>
                      {block.replace(/\*\*(.*?)\*\*/, "")}
                    </p>
                  );
                }
                if (block.startsWith("- ")) {
                  const items = block.split("\n").filter((l) => l.startsWith("- "));
                  return (
                    <ul key={i} className="space-y-2 mb-6">
                      {items.map((item, j) => (
                        <li key={j} className="flex items-start gap-3 text-[#8B8BA7]">
                          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 shrink-0" />
                          {item.replace("- ", "")}
                        </li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={i} className="text-[#8B8BA7] leading-relaxed mb-6 text-base">
                    {block.replace(/\*\*(.*?)\*\*/g, "$1")}
                  </p>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-white/[0.03] border border-white/[0.08] rounded-2xl">
              <p className="text-[#8B8BA7] text-lg mb-4">Full article coming soon.</p>
              <p className="text-[#8B8BA7]">{post.excerpt}</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#111118]/50">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="relative overflow-hidden rounded-2xl bg-white/[0.03] border border-violet-500/20 p-10 text-center">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 to-cyan-500/10" />
            <div className="relative">
              <h2 className="text-3xl font-bold text-white mb-4">Ready to automate like this?</h2>
              <p className="text-[#8B8BA7] text-lg mb-8">
                Start your free trial and build your first workflow in under 20 minutes.
              </p>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 hover:shadow-glow-violet transition-all duration-200"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related posts */}
      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-bold text-white mb-8">More from the blog</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((relPost) => (
              <Link
                key={relPost.id}
                href={`/blog/${relPost.slug}`}
                className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 group hover:border-violet-500/30 hover:-translate-y-0.5 will-change-transform transition-all duration-300"
              >
                <span className="text-xs font-semibold px-3 py-1 rounded-full border bg-violet-500/10 border-violet-500/20 text-violet-300 mb-4 inline-block">
                  {relPost.category}
                </span>
                <h3 className="text-white font-bold leading-snug mb-2 group-hover:text-violet-300 transition-colors">
                  {relPost.title}
                </h3>
                <p className="text-[#8B8BA7] text-xs mt-3 flex items-center gap-1.5">
                  <Clock className="w-3 h-3" />
                  {relPost.readTime}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
