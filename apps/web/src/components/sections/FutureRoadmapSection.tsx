import { FlaskConical, Satellite, Plane, ArrowRight, ChevronRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import GlowCard from "@/components/ui/GlowCard";
import RobotVisual from "@/components/interactive/RobotVisual";
import MagicGrid from "@/components/interactive/MagicGrid";
import RocketLaunch from "@/components/interactive/RocketLaunch";

const roadmapItems = [
  {
    icon: FlaskConical,
    title: "AI-Based Robotics",
    phase: "Future Research Direction",
    description:
      "Exploring intelligent physical assistants and automation systems that leverage the same local-first AI intelligence layer built for software agents.",
    detail:
      "The same reasoning and perception systems powering Intelliyah agents could, in future research, be adapted for robotic perception, planning, and action execution.",
    color: "from-cyan-500 to-cyan-400",
    glow: "cyan" as const,
  },
  {
    icon: Plane,
    title: "AI-Assisted Drones",
    phase: "Future Research Direction",
    description:
      "Investigating AI-native drone systems capable of autonomous perception, terrain navigation, inspection workflows, and field intelligence.",
    detail:
      "Future research direction for applying multimodal vision models and edge AI inference to unmanned aerial systems for inspection, monitoring, and field intelligence.",
    color: "from-violet-500 to-violet-400",
    glow: "violet" as const,
  },
  {
    icon: Satellite,
    title: "Satellite-Aware Intelligence",
    phase: "Future Research Direction",
    description:
      "Long-term research into geospatial AI, remote sensing data analysis, and large-scale environmental intelligence systems.",
    detail:
      "Exploring how AI can process satellite imagery and geospatial data for environmental monitoring, infrastructure analysis, and planetary-scale intelligence.",
    color: "from-pink-500 to-pink-400",
    glow: "pink" as const,
  },
];

export default function FutureRoadmapSection() {
  return (
    <section id="roadmap" className="py-28 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="absolute inset-0 hero-grid opacity-30 pointer-events-none" />
      <MagicGrid />

      <Container className="relative z-10">
        <SectionHeader
          eyebrow="Future Research Direction"
          title="Intelligence That"
          titleAccent="Expands Everywhere."
          className="mb-6"
        />

        {/* Honest vision statement */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Today, Intelliyah starts with local-first AI agents, knowledge systems, and
            human-centric software. Tomorrow, the same intelligence layer can expand into
            physical and spatial systems — AI-assisted robotics, autonomous drone workflows,
            and satellite-aware intelligence systems.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-yellow-500/20 bg-yellow-500/5 text-yellow-400/80 text-xs font-medium">
            <FlaskConical className="w-3.5 h-3.5" />
            These are long-term research directions — not current finished products.
          </div>
        </div>

        {/* Roadmap cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {roadmapItems.map(({ icon: Icon, title, phase, description, detail, color, glow }) => (
            <GlowCard key={title} glow={glow} padding="p-8" className="flex flex-col gap-5">
              <div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-xs text-slate-500 font-medium tracking-wide mb-2">
                  {phase}
                </div>
                <h3 className="text-white font-bold text-xl mb-3">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-3">{description}</p>
                <p className="text-slate-500 text-xs leading-relaxed">{detail}</p>
              </div>
              <div className="mt-auto pt-4 border-t border-white/5 flex items-center gap-1 text-slate-600 text-xs">
                <FlaskConical className="w-3 h-3" />
                Research phase
              </div>
            </GlowCard>
          ))}
        </div>

        {/* Robot visual + Rocket launch row */}
        <div className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Robot */}
          <div className="flex justify-center md:justify-end">
            <RobotVisual />
          </div>
          {/* Rocket + text */}
          <div className="flex justify-center md:justify-start">
            <RocketLaunch />
          </div>
        </div>

        {/* Timeline banner */}
        <div className="rounded-2xl border border-cyan-500/10 bg-gradient-to-r from-slate-900 via-cyan-950/20 to-slate-900 p-8 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-cyan-400 text-xs font-semibold tracking-widest uppercase">Now</div>
              <div className="text-white font-bold text-lg leading-snug">Local AI Agents</div>
              <div className="text-slate-500 text-xs leading-relaxed">
                Knowledge systems, agent builders, and human-centric software
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="flex items-center gap-1 text-slate-700">
                <ChevronRight className="w-4 h-4" />
                <ChevronRight className="w-4 h-4" />
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-violet-400 text-xs font-semibold tracking-widest uppercase">Future</div>
              <div className="text-white font-bold text-lg leading-snug">Physical Intelligence</div>
              <div className="text-slate-500 text-xs leading-relaxed">
                Robotics, drone systems, and satellite-aware intelligence
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
