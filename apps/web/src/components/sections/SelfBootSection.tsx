import { Brain, Workflow, Lock, FlaskConical, ArrowRight, User, Bot } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import GlowCard from "@/components/ui/GlowCard";
import MagicGrid from "@/components/interactive/MagicGrid";

const featureCards = [
  {
    icon: Brain,
    title: "Personal Knowledge Memory",
    description:
      "Learns from documents, notes, workflows, and project context — building a persistent intelligence layer that understands your domain at a deep level.",
    glow: "cyan" as const,
    accent: "text-cyan-400",
    border: "border-cyan-500/20",
    bg: "bg-cyan-500/8",
  },
  {
    icon: Workflow,
    title: "Shadow Agent Workflow",
    description:
      "A parallel agent layer that assists with tasks, planning, writing, research, and decision support — running alongside your work without disrupting it.",
    glow: "violet" as const,
    accent: "text-violet-400",
    border: "border-violet-500/20",
    bg: "bg-violet-500/8",
  },
  {
    icon: Lock,
    title: "Local-First Personal AI",
    description:
      "Private memory, local intelligence, and user-owned data — your digital self stays on your hardware, fully portable, zero cloud exposure.",
    glow: "cyan" as const,
    accent: "text-emerald-400",
    border: "border-emerald-500/20",
    bg: "bg-emerald-500/8",
  },
  {
    icon: FlaskConical,
    title: "Future Robotic Embodiment",
    description:
      "Long-term research direction for extending digital intelligence into physical assistants — bridging software agents and real-world automation. Not a current product.",
    glow: "pink" as const,
    accent: "text-pink-400",
    border: "border-pink-500/20",
    bg: "bg-pink-500/8",
  },
];

// Phase: "now" = digital-first, currently in development
//        "future" = long-term research direction
const pipeline = [
  { icon: User,        label: "Human Idea",          phase: "now",    color: "cyan"   },
  { icon: Brain,       label: "Personal Knowledge",  phase: "now",    color: "cyan"   },
  { icon: Bot,         label: "Virtual Self",         phase: "now",    color: "violet" },
  { icon: Workflow,    label: "Shadow Agent",         phase: "now",    color: "violet" },
  { icon: FlaskConical,label: "Future Embodiment",   phase: "future", color: "pink"   },
];

const nodeStyles: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  cyan: {
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/35",
    text: "text-cyan-400",
    glow: "shadow-[0_0_14px_rgba(6,182,212,0.25)]",
  },
  violet: {
    bg: "bg-violet-500/10",
    border: "border-violet-500/35",
    text: "text-violet-400",
    glow: "shadow-[0_0_14px_rgba(139,92,246,0.25)]",
  },
  pink: {
    bg: "bg-pink-500/10",
    border: "border-pink-500/30",
    text: "text-pink-400",
    glow: "shadow-[0_0_14px_rgba(236,72,153,0.2)]",
  },
};

export default function SelfBootSection() {
  return (
    <section id="self-boot" className="py-28 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
      <div className="absolute inset-0 glow-blob-violet opacity-18 pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/15 to-transparent" />
      <MagicGrid />

      <Container className="relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-5">
          <SectionHeader
            eyebrow="Future Product Vision"
            title="Next Vision:"
            titleAccent="Self-Boot Virtual Self"
          />
        </div>

        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Beyond custom AI agents, the next vision is a Self-Boot Virtual Self — a personal AI layer
            designed to understand a person&rsquo;s knowledge, workflow, writing style, and goals. It begins
            as a digital shadow agent for task assistance, document reasoning, memory, and workflow
            support, with long-term research toward physical robotic embodiment.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-400/80 text-xs font-medium">
            <FlaskConical className="w-3 h-3" />
            Future product vision — not a current finished product
          </div>
        </div>

        {/* Pipeline visualization */}
        <div className="mb-4">
          {/* Steps row */}
          <div className="flex flex-col sm:flex-row items-center justify-center flex-wrap">
            {pipeline.map(({ icon: Icon, label, color }, idx) => {
              const styles = nodeStyles[color];
              return (
                <div key={label} className="flex items-center">
                  <div className="flex flex-col items-center gap-2.5 px-3 py-3">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border ${styles.bg} ${styles.border} ${styles.glow} transition-all duration-300`}
                    >
                      <Icon className={`w-5 h-5 ${styles.text}`} />
                    </div>
                    <span className={`text-xs font-medium text-center leading-tight w-[82px] ${styles.text}`}>
                      {label}
                    </span>
                  </div>
                  {idx < pipeline.length - 1 && (
                    <>
                      {/* Divider arrow — hidden on mobile, shown between steps 3→4 with special style */}
                      {idx === 3 ? (
                        <div className="hidden sm:flex flex-col items-center gap-0.5 px-1">
                          <ArrowRight className="w-4 h-4 text-pink-500/50" />
                        </div>
                      ) : (
                        <ArrowRight className="w-4 h-4 text-slate-700 flex-shrink-0 hidden sm:block" />
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* Phase labels under pipeline */}
          <div className="hidden sm:flex justify-center mt-3 gap-0">
            {/* "Digital-first now" spans steps 0-3 */}
            <div className="flex flex-col items-center" style={{ width: "calc(4 * (11*4px + 24px + 16px))" }}>
              <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-500/25 to-violet-500/25 mb-1.5" />
              <span className="text-[10px] text-slate-600 font-medium tracking-widest uppercase">
                Digital-first now
              </span>
            </div>
            {/* Spacer for the arrow */}
            <div className="w-6" />
            {/* "Future Research" for step 4 */}
            <div className="flex flex-col items-center" style={{ width: "calc(1 * (11*4px + 24px))" }}>
              <div className="w-full h-px bg-gradient-to-r from-transparent via-pink-500/25 to-transparent mb-1.5" />
              <span className="text-[10px] text-pink-400/50 font-medium tracking-widest uppercase whitespace-nowrap">
                Long-term research
              </span>
            </div>
          </div>

          {/* Mobile phase labels */}
          <div className="flex sm:hidden justify-center gap-6 mt-3 text-[10px] font-medium tracking-widest uppercase">
            <span className="text-slate-600">Digital-first now</span>
            <span className="text-pink-400/50">Long-term research →</span>
          </div>

          {/* Robotic embodiment disclaimer */}
          <p className="text-center text-xs text-slate-600 mt-3 italic">
            Digital-first vision now. Physical embodiment remains a long-term research direction.
          </p>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/8 to-transparent my-12" />

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featureCards.map(({ icon: Icon, title, description, glow, accent, border, bg }) => (
            <GlowCard key={title} glow={glow} padding="p-7" className="flex gap-5 items-start">
              <div
                className={`w-11 h-11 rounded-xl ${bg} ${border} border flex items-center justify-center flex-shrink-0 mt-0.5`}
              >
                <Icon className={`w-5 h-5 ${accent}`} />
              </div>
              <div>
                <h3 className="text-white font-semibold text-base mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
