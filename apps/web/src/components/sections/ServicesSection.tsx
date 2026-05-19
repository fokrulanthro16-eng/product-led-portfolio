import {
  Bot,
  FileText,
  Database,
  HardDrive,
  Globe,
  Rocket,
  Layers,
  Brain,
  Cpu,
  BrainCircuit,
  Workflow,
  Webhook,
  Repeat,
  ArrowRight,
  Mail,
  MessageCircle,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import GlowCard from "@/components/ui/GlowCard";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { services } from "@/config/projects";
import { siteConfig } from "@/config/site";

const iconMap: Record<string, React.ElementType> = {
  Bot,
  FileText,
  Database,
  HardDrive,
  Globe,
  Rocket,
  Layers,
  Brain,
  Cpu,
  BrainCircuit,
  Workflow,
  Webhook,
  Repeat,
};

const glowCycle = ["cyan", "violet", "pink", "cyan", "violet", "pink", "cyan", "violet", "cyan"] as const;

export default function ServicesSection() {
  return (
    <section id="services" className="py-28 bg-slate-950 relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-pink-500/20 to-transparent" />

      <Container>
        <SectionHeader
          eyebrow="Custom AI Services"
          title="Bring Your Idea."
          titleAccent="I'll Build the AI."
          subtitle="From simple AI assistants to local-first agent platforms and full-stack AI SaaS products — I help turn ideas, documents, and workflows into intelligent systems."
          className="mb-16"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon] ?? Bot;
            const glow = glowCycle[idx % glowCycle.length];

            return (
              <GlowCard key={service.title} glow={glow} padding="p-6" className="group">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 flex-shrink-0 rounded-xl bg-slate-800 border border-white/8 flex items-center justify-center group-hover:border-cyan-500/20 transition-colors">
                    <Icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-sm mb-1.5 leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </GlowCard>
            );
          })}
        </div>

        {/* CTA panel */}
        <div className="rounded-2xl border border-white/8 bg-gradient-to-r from-slate-900 via-slate-900/60 to-slate-900 p-8 md:p-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-white text-2xl md:text-3xl font-bold mb-4">
              Have an idea? Let&apos;s turn it into{" "}
              <span className="text-gradient-cyan">a custom AI system.</span>
            </h3>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-8">
              Bring your idea, data, or workflow. Let&apos;s turn it into a custom AI agent and
              automation system — fast, private, and maintainable.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <PrimaryButton
                href={`mailto:${siteConfig.contact.email}`}
                variant="primary"
                size="lg"
                external
              >
                <Mail className="w-4 h-4" />
                Email Me
              </PrimaryButton>
              <PrimaryButton
                href={siteConfig.contact.whatsappUrl}
                variant="secondary"
                size="lg"
                external
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </PrimaryButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
