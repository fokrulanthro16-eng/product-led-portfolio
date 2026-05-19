import { Mail, MessageCircle, GitBranch, X, ArrowRight, MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { siteConfig } from "@/config/site";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
    description: "Best for project inquiries and detailed proposals",
    color: "hover:border-cyan-500/30 hover:text-cyan-400",
    iconColor: "text-cyan-400",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: siteConfig.contact.whatsapp,
    href: siteConfig.contact.whatsappUrl,
    description: "For quick questions and project discussions",
    color: "hover:border-green-500/30 hover:text-green-400",
    iconColor: "text-green-400",
    external: true,
  },
  {
    icon: GitBranch,
    label: "GitHub",
    value: "fokrulanthro16-eng",
    href: siteConfig.contact.github,
    description: "Browse real engineering projects and code",
    color: "hover:border-white/20 hover:text-white",
    iconColor: "text-white",
    external: true,
  },
  {
    icon: X,
    label: "X / Twitter",
    value: siteConfig.contact.twitterHandle,
    href: siteConfig.contact.twitter,
    description: "AI engineering updates and thoughts",
    color: "hover:border-sky-500/30 hover:text-sky-400",
    iconColor: "text-sky-400",
    external: true,
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-28 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="absolute inset-0 glow-blob-cyan opacity-15 pointer-events-none" />

      <Container className="relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <SectionHeader
            eyebrow="Get in Touch"
            title="Let's Build Something"
            titleAccent="Intelligent Together."
            subtitle="Have an AI project in mind? Need a custom agent, document chatbot, or full AI SaaS? Reach out — let's explore what's possible."
          />
          <div className="mt-4 flex items-center justify-center gap-2 text-slate-500 text-sm">
            <MapPin className="w-3.5 h-3.5" />
            <span>Based in Bangladesh — available for remote projects worldwide</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {contactLinks.map(({ icon: Icon, label, value, href, description, color, iconColor, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className={`group flex items-center gap-5 p-5 rounded-2xl border border-white/8 bg-slate-900/50 backdrop-blur-sm transition-all duration-200 ${color}`}
            >
              <div className="w-12 h-12 rounded-xl bg-slate-800 border border-white/8 flex items-center justify-center flex-shrink-0 group-hover:border-current transition-colors">
                <Icon className={`w-5 h-5 ${iconColor}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-white font-semibold text-sm">{label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-current transition-colors" />
                </div>
                <p className="text-slate-400 text-xs font-mono truncate mb-1">{value}</p>
                <p className="text-slate-500 text-xs">{description}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Quick pitch */}
        <div className="rounded-2xl border border-white/8 bg-gradient-to-br from-slate-900 to-slate-900/40 p-8 md:p-12 text-center">
          <h3 className="text-white text-2xl font-bold mb-4">
            Not sure where to start?
          </h3>
          <p className="text-slate-400 text-base leading-relaxed max-w-xl mx-auto mb-6">
            Tell me your idea in one sentence. I&apos;ll tell you exactly how I&apos;d build it — and what tech
            stack would make it fast, private, and maintainable.
          </p>
          <a
            href={`mailto:${siteConfig.contact.email}?subject=AI Project Idea`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 text-sm font-semibold hover:from-cyan-400 hover:to-cyan-300 transition-all duration-200 shadow-[0_0_20px_rgba(6,182,212,0.25)] hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]"
          >
            <Mail className="w-4 h-4" />
            Send Your Idea
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </Container>
    </section>
  );
}
