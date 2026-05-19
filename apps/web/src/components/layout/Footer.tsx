import Link from "next/link";
import { Mail, MessageCircle, GitBranch, X, Zap, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import Container from "@/components/ui/Container";

const footerLinks = {
  product: [
    { label: "Intelliyah AI", href: "/intelliyah" },
    { label: "Dashboard Preview", href: "/dashboard" },
    { label: "Idea-to-Local-AI", href: "/intelliyah#idea-builder" },
    { label: "AI Knowledge Vault", href: "/intelliyah#knowledge-vault" },
    { label: "Pricing", href: "/intelliyah#pricing" },
  ],
  engineer: [
    { label: "Projects", href: "/#projects" },
    { label: "Services", href: "/#services" },
    { label: "Tech Stack", href: "/#tech" },
    { label: "Vision", href: "/#vision" },
    { label: "Contact", href: "/#contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/8">
      <Container>
        {/* Top */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center shadow-[0_0_16px_rgba(6,182,212,0.3)]">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-white font-bold text-base tracking-wider">FOKRUL ISLAM</span>
                <div className="text-xs text-slate-500">AI Engineer</div>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-3">
              Building human-centric AI systems that combine local-first intelligence,
              multimodal agents, vector-powered RAG, and full-stack product engineering.
            </p>
            <p className="text-cyan-400/70 text-xs font-medium tracking-wide mb-6">
              Building human-centric AI systems from Bangladesh.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="w-9 h-9 rounded-lg bg-slate-800 border border-white/8 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 border border-white/8 flex items-center justify-center text-slate-400 hover:text-green-400 hover:border-green-500/30 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 border border-white/8 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 transition-colors"
                aria-label="GitHub"
              >
                <GitBranch className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.contact.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 border border-white/8 flex items-center justify-center text-slate-400 hover:text-sky-400 hover:border-sky-500/30 transition-colors"
                aria-label="Twitter / X"
              >
                <X className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Product links */}
          <div>
            <h3 className="text-white text-sm font-semibold mb-4 tracking-wide">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 text-sm hover:text-cyan-400 transition-colors flex items-center gap-1 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-4 group-hover:ml-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineer links */}
          <div>
            <h3 className="text-white text-sm font-semibold mb-4 tracking-wide">Engineer</h3>
            <ul className="space-y-3">
              {footerLinks.engineer.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 text-sm hover:text-cyan-400 transition-colors flex items-center gap-1 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-4 group-hover:ml-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">
            © 2025 FOKRUL ISLAM. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-slate-500 text-xs">
              Powered by{" "}
              <span className="text-cyan-400 font-medium">Intelliyah AI</span>
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
