import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { BlogPost } from "@/types";

interface BlogCardProps {
  post: BlogPost;
}

const CATEGORY_COLORS: Record<string, string> = {
  "Case Studies": "bg-cyan-500/10 border-cyan-500/20 text-cyan-300",
  "Industry": "bg-violet-500/10 border-violet-500/20 text-violet-300",
  "Product": "bg-pink-500/10 border-pink-500/20 text-pink-300",
  "Tutorials": "bg-green-500/10 border-green-500/20 text-green-300",
};

export function BlogCard({ post }: BlogCardProps) {
  const categoryClass = CATEGORY_COLORS[post.category] || "bg-violet-500/10 border-violet-500/20 text-violet-300";

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 flex flex-col hover:border-violet-500/30 hover:-translate-y-0.5 will-change-transform transition-all duration-300"
    >
      <div className="flex items-center gap-3 mb-4">
        <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${categoryClass}`}>
          {post.category}
        </span>
        <div className="flex items-center gap-1.5 text-[#8B8BA7] text-xs">
          <Clock className="w-3 h-3" />
          {post.readTime}
        </div>
      </div>

      <h2 className="text-white font-bold text-lg leading-snug mb-3 group-hover:text-violet-300 transition-colors flex-1">
        {post.title}
      </h2>

      <p className="text-[#8B8BA7] text-sm leading-relaxed mb-6 line-clamp-3">
        {post.excerpt}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-bold text-xs shrink-0">
            {post.author.initials}
          </div>
          <div>
            <p className="text-white text-xs font-semibold">{post.author.name}</p>
            <p className="text-[#8B8BA7] text-[11px]">{post.date}</p>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-[#8B8BA7] group-hover:text-violet-400 group-hover:translate-x-1 transition-all duration-200" />
      </div>
    </Link>
  );
}
