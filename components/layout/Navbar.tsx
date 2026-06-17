"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Zap, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: 'all 0.3s ease',
          ...(scrolled
            ? {
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                background: 'rgba(10,10,15,0.85)',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }
            : { background: 'transparent' }),
        }}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center will-change-transform transition-all duration-300 group-hover:shadow-glow-violet">
                <Zap className="w-4 h-4 text-white" fill="white" />
              </div>
              <span className="font-bold text-base text-white">
                Nexus <span className="gradient-text">AI</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm transition-colors duration-200",
                      pathname === item.href
                        ? "text-white bg-white/[0.08]"
                        : "text-[#8B8BA7] hover:text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="px-4 py-2 text-sm font-medium text-[#8B8BA7] hover:text-white border border-white/[0.12] rounded-lg inline-flex items-center transition-all duration-200 hover:border-white/25 hover:bg-white/[0.04]"
              >
                Sign In
              </Link>
              <Link
                href="/pricing"
                className="px-4 py-2 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 inline-flex items-center will-change-transform hover:shadow-glow-violet hover:scale-[1.02] transition-all duration-200"
              >
                Start Free Trial
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-[#8B8BA7] hover:text-white hover:bg-white/[0.05] transition-colors"
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-all duration-300",
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div
          className="absolute inset-0 bg-[#0A0A0F]/80 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={cn(
            "absolute top-0 right-0 bottom-0 w-72 bg-[#111118] border-l border-white/[0.08] flex flex-col transition-transform duration-300 ease-out will-change-transform",
            mobileOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.08]">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-white" fill="white" />
              </div>
              <span className="font-bold text-white">
                Nexus <span className="gradient-text">AI</span>
              </span>
            </Link>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-lg text-[#8B8BA7] hover:text-white hover:bg-white/[0.05]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "block px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200",
                  pathname === item.href
                    ? "text-white bg-white/[0.08]"
                    : "text-[#8B8BA7] hover:text-white hover:bg-white/[0.04]"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="px-4 py-6 border-t border-white/[0.08] space-y-3">
            <Link
              href="/contact"
              className="flex w-full text-center py-3 px-4 text-sm font-medium text-[#8B8BA7] border border-white/[0.12] rounded-xl hover:border-white/25 hover:text-white transition-all items-center justify-center"
            >
              Sign In
            </Link>
            <Link
              href="/pricing"
              className="flex w-full text-center py-3 px-4 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 hover:shadow-glow-violet transition-all items-center justify-center"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
