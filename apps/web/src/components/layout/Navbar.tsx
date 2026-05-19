"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/85 backdrop-blur-2xl border-b border-white/[0.07] shadow-[0_1px_0_rgba(255,255,255,0.03),0_4px_24px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl border border-cyan-500/35 bg-slate-900/80 shadow-[0_0_18px_rgba(6,182,212,0.28),0_0_1px_rgba(6,182,212,0.15)_inset] p-1 group-hover:border-cyan-400/55 group-hover:shadow-[0_0_24px_rgba(6,182,212,0.42)] transition-all duration-200">
              <Image
                src="/images/intelliyash-logo.jpeg"
                alt="Intelliyash AI"
                width={32}
                height={32}
                style={{ objectFit: "contain", display: "block" }}
                unoptimized
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-white font-bold text-[15px] tracking-wide">
                Intelliyash
              </span>
              <span className="text-cyan-400/60 text-[10px] font-medium tracking-widest uppercase">
                AI Platform
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.07] transition-all duration-150 relative group"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Hire Me
            </a>
            <Link
              href="/intelliyah"
              className="px-4 py-2 text-sm font-semibold rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 hover:from-cyan-400 hover:to-cyan-300 transition-all duration-200 shadow-[0_0_16px_rgba(6,182,212,0.25)]"
            >
              Intelliyah AI
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-slate-950/95 backdrop-blur-xl border-b border-white/8">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 text-sm text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-white/8 flex flex-col gap-2">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="px-4 py-3 text-sm text-slate-300 hover:text-white rounded-xl hover:bg-white/5 transition-colors"
              >
                Hire Me
              </a>
              <Link
                href="/intelliyah"
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 text-sm font-semibold rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 text-center"
              >
                Explore Intelliyah AI
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
