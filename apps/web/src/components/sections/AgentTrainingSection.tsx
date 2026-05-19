import {
  FileSearch,
  BrainCircuit,
  ClipboardList,
  PlugZap,
  Cpu,
  CheckCircle,
  FlaskConical,
  ArrowRight,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import GlowCard from "@/components/ui/GlowCard";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { siteConfig } from "@/config/site";

const trainingCards = [
  {
    icon: FileSearch,
    title: "Document Knowledge Training",
    description:
      "PDFs, notes, policies, research files, product catalogs, FAQs, and business documents — uploaded and indexed into agent memory.",
    glow: "cyan" as const,
    accent: "text-cyan-400",
    bg: "bg-cyan-500/8",
    border: "border-cyan-500/20",
    badge: null,
  },
  {
    icon: BrainCircuit,
    title: "RAG + Vector Memory",
    description:
      "Embeddings, Supabase pgvector, and semantic search power accurate knowledge retrieval — agents answer from your data, not generic training.",
    glow: "violet" as const,
    accent: "text-violet-400",
    bg: "bg-violet-500/8",
    border: "border-violet-500/20",
    badge: null,
  },
  {
    icon: ClipboardList,
    title: "Workflow Rules & Prompts",
    description:
      "Teach agents how to follow business logic, response style, task sequences, escalation rules, and domain-specific decision boundaries.",
    glow: "cyan" as const,
    accent: "text-emerald-400",
    bg: "bg-emerald-500/8",
    border: "border-emerald-500/20",
    badge: null,
  },
  {
    icon: PlugZap,
    title: "Tool-Connected Agents",
    description:
      "Prepare agents to work with email, forms, databases, dashboards, APIs, and automation tools — moving beyond chat into real workflows.",
    glow: "violet" as const,
    accent: "text-violet-400",
    bg: "bg-violet-500/8",
    border: "border-violet-500/20",
    badge: null,
  },
  {
    icon: Cpu,
    title: "Advanced Fine-Tuning",
    description:
      "Future and custom enterprise option: train or fine-tune language models on your dataset when the GPU capacity, evaluation pipeline, and data volume are ready. This is an advanced service, not a standard offering.",
    glow: "pink" as const,
    accent: "text-pink-400",
    bg: "bg-pink-500/8",
    border: "border-pink-500/20",
    badge: "Future / Custom",
  },
];

const whatItMeans = [
  "Agent training means knowledge training — not foundation model training",
  "Agents learn from your documents, rules, and workflows",
  "Powered by RAG, vector embeddings, and structured prompts",
  "No ML research degree or GPU cluster required",
  "Knowledge can be updated at any time as your business evolves",
];

export default function AgentTrainingSection() {
  return (
    <section id="agent-training" className="py-28 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="absolute inset-0 glow-blob-cyan opacity-12 pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeader
          eyebrow="Custom AI Agent Training"
          title="Train Agents With Your"
          titleAccent="Knowledge."
          subtitle="Not every business needs a new AI model from scratch. Most need a custom AI agent that understands their documents, products, rules, and workflows."
          className="mb-6"
        />

        {/* Copy + what it means */}
        <div className="max-w-3xl mx-auto mb-14">
          <p className="text-slate-400 text-base leading-relaxed text-center mb-8">
            Intelliyah is designed to turn business knowledge into agent memory using RAG, vector
            search, prompt rules, and tool-connected workflows — so agents answer accurately from
            your data, not from generic training data.
          </p>

          {/* What "agent training" means */}
          <div className="rounded-2xl border border-cyan-500/15 bg-cyan-500/4 p-6">
            <p className="text-cyan-400 text-xs font-semibold tracking-widest uppercase mb-4">
              What agent training actually means
            </p>
            <div className="space-y-2.5">
              {whatItMeans.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cards — 4 in 2×2, then full-width 5th */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
          {trainingCards.slice(0, 4).map(({ icon: Icon, title, description, glow, accent, bg, border }) => (
            <GlowCard key={title} glow={glow} padding="p-6" className="flex gap-4 items-start">
              <div className={`w-11 h-11 rounded-xl ${bg} border ${border} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                <Icon className={`w-5 h-5 ${accent}`} />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-2">{title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{description}</p>
              </div>
            </GlowCard>
          ))}
        </div>

        {/* Advanced Fine-Tuning — full width, clearly labeled future */}
        {(() => {
          const card = trainingCards[4];
          const Icon = card.icon;
          return (
            <GlowCard glow="pink" padding="p-6" className="flex flex-col sm:flex-row gap-5 items-start mb-14">
              <div className={`w-12 h-12 rounded-xl ${card.bg} border ${card.border} flex items-center justify-center flex-shrink-0`}>
                <Icon className={`w-6 h-6 ${card.accent}`} />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h3 className="text-white font-semibold text-base">{card.title}</h3>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-pink-500/25 bg-pink-500/8 text-pink-400 text-xs font-medium">
                    <FlaskConical className="w-3 h-3" />
                    {card.badge}
                  </span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{card.description}</p>
              </div>
            </GlowCard>
          );
        })()}

        {/* CTA */}
        <div className="rounded-2xl border border-white/8 bg-gradient-to-r from-slate-900 via-cyan-950/15 to-slate-900 p-8 md:p-10 text-center">
          <h3 className="text-white text-xl md:text-2xl font-bold mb-3">
            Ready to train an agent on{" "}
            <span className="text-gradient-cyan">your knowledge?</span>
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xl mx-auto">
            Share your documents, workflow, or use case. I&apos;ll design a custom agent training
            pipeline that fits your business.
          </p>
          <PrimaryButton
            href={`mailto:${siteConfig.contact.email}?subject=Custom AI Agent Training`}
            variant="primary"
            size="lg"
            external
          >
            <ArrowRight className="w-4 h-4" />
            Start Agent Training
          </PrimaryButton>
        </div>
      </Container>
    </section>
  );
}
