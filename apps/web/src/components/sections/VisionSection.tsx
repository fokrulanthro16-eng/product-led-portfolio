import { Brain, Layers, Users, Zap } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import GlowCard from "@/components/ui/GlowCard";

const pillars = [
  {
    icon: Brain,
    title: "Local-First Intelligence",
    description:
      "AI systems that run privately on your machine — no cloud dependency, no data leaving your control.",
    glow: "cyan" as const,
  },
  {
    icon: Layers,
    title: "Multimodal Agents",
    description:
      "Agents that see, read, and reason across text, images, and documents simultaneously.",
    glow: "violet" as const,
  },
  {
    icon: Users,
    title: "Human-Centric Design",
    description:
      "Complex systems hidden behind calm, simple interfaces. Powerful inside. Quiet outside.",
    glow: "pink" as const,
  },
  {
    icon: Zap,
    title: "High-Performance Stacks",
    description:
      "Rust for speed and safety. Python for intelligence. Together they form the backbone of real AI products.",
    glow: "cyan" as const,
  },
];

export default function VisionSection() {
  return (
    <section id="vision" className="py-28 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 glow-blob-violet opacity-30 pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeader
          eyebrow="Core Vision"
          title="Architecting the Synergy of"
          titleAccent="Anthropology & AI"
          subtitle="Powerful systems should feel simple. The goal is AI that hides its complexity behind calm, human-friendly interfaces — built for real people with real needs."
          className="mb-16"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map(({ icon: Icon, title, description, glow }) => (
            <GlowCard key={title} glow={glow} className="flex flex-col gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-800 to-slate-700 border border-white/8 flex items-center justify-center">
                <Icon className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-base mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
              </div>
            </GlowCard>
          ))}
        </div>

        {/* Vision quote */}
        <div className="mt-16 rounded-2xl border border-cyan-500/15 bg-gradient-to-r from-cyan-500/5 via-slate-900/50 to-violet-500/5 p-8 md:p-12 text-center">
          <blockquote className="text-white text-xl md:text-2xl font-light leading-relaxed italic max-w-3xl mx-auto">
            "Today we build AI agents and tools. Tomorrow the same intelligence layer
            expands into physical systems — robotics, drones, satellite awareness.{" "}
            <span className="text-gradient-cyan not-italic font-semibold">
              One coherent intelligence. Everywhere.
            </span>"
          </blockquote>
          <p className="mt-6 text-slate-500 text-sm tracking-wide">— FOKRUL ISLAM, Founder of Intelliyah AI</p>
        </div>
      </Container>
    </section>
  );
}
