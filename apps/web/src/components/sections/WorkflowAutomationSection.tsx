import {
  Webhook,
  FunctionSquare,
  Cpu,
  Repeat,
  Network,
  ArrowRight,
  Zap,
  Mail,
  FileSearch,
  MessageCircle,
  Bell,
  GitBranch,
  FolderOpen,
  Table2,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import GlowCard from "@/components/ui/GlowCard";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { siteConfig } from "@/config/site";

const automationExamples = [
  {
    icon: Table2,
    steps: ["Website lead", "AI classification", "Database / Sheet save"],
    color: "text-cyan-400",
  },
  {
    icon: Mail,
    steps: ["PDF upload", "AI summary", "Email report"],
    color: "text-violet-400",
  },
  {
    icon: MessageCircle,
    steps: ["Customer question", "AI response draft", "Support workflow"],
    color: "text-cyan-400",
  },
  {
    icon: Bell,
    steps: ["New order event", "Invoice workflow", "Notification sent"],
    color: "text-pink-400",
  },
  {
    icon: Zap,
    steps: ["Supabase DB event", "AI agent task", "Action executed"],
    color: "text-violet-400",
  },
  {
    icon: GitBranch,
    steps: ["GitHub update", "Build / deploy", "Automation triggered"],
    color: "text-emerald-400",
  },
  {
    icon: FolderOpen,
    steps: ["Folder watcher", "AI processing", "Generated output"],
    color: "text-cyan-400",
  },
];

const toolCards = [
  {
    icon: Webhook,
    title: "n8n Automation",
    description:
      "Open workflow automation for connecting apps, APIs, databases, and AI agents. Self-hostable, no vendor lock-in.",
    glow: "cyan" as const,
    accent: "text-cyan-400",
    bg: "bg-cyan-500/8",
    border: "border-cyan-500/20",
    badge: null,
  },
  {
    icon: FunctionSquare,
    title: "Supabase Edge Functions",
    description:
      "Database-triggered backend automation, cron jobs, secure server logic, and real-time database events.",
    glow: "violet" as const,
    accent: "text-violet-400",
    bg: "bg-violet-500/8",
    border: "border-violet-500/20",
    badge: null,
  },
  {
    icon: FileSearch,
    title: "Python Workers",
    description:
      "AI processing, document parsing, embeddings, summaries, and background tasks — flexible and production-ready.",
    glow: "cyan" as const,
    accent: "text-emerald-400",
    bg: "bg-emerald-500/8",
    border: "border-emerald-500/20",
    badge: null,
  },
  {
    icon: Cpu,
    title: "Rust Automation Engine",
    description:
      "Future local-first, high-performance automation for package building, system orchestration, and low-latency workflows.",
    glow: "pink" as const,
    accent: "text-orange-400",
    bg: "bg-orange-500/8",
    border: "border-orange-500/20",
    badge: "Coming Soon",
  },
  {
    icon: Repeat,
    title: "Zapier / Make / Pipedream",
    description:
      "Alternative automation platforms for client-specific workflows, third-party integrations, and no-code pipelines.",
    glow: "violet" as const,
    accent: "text-violet-400",
    bg: "bg-violet-500/8",
    border: "border-violet-500/20",
    badge: null,
  },
  {
    icon: Network,
    title: "Node-RED",
    description:
      "Future-friendly option for IoT, robotics, sensors, and local hardware automation integrated with AI agents.",
    glow: "pink" as const,
    accent: "text-pink-400",
    bg: "bg-pink-500/8",
    border: "border-pink-500/20",
    badge: "Future Direction",
  },
];

export default function WorkflowAutomationSection() {
  return (
    <section id="workflow-automation" className="py-28 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
      <div className="absolute inset-0 glow-blob-violet opacity-12 pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeader
          eyebrow="AI Workflow Automation"
          title="Connect AI Agents With"
          titleAccent="Real Business Tools."
          subtitle="Custom AI becomes more powerful when it can act inside a workflow — not just chat."
          className="mb-6"
        />

        <p className="text-slate-400 text-base leading-relaxed text-center max-w-3xl mx-auto mb-16">
          Intelliyah can connect agents with forms, email, databases, dashboards, notifications,
          and business pipelines using n8n, Supabase Functions, custom Python workers, or future
          Rust automation services.
        </p>

        {/* Automation examples */}
        <div className="mb-16">
          <p className="text-slate-500 text-xs font-semibold tracking-widest uppercase text-center mb-6">
            Automation examples
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {automationExamples.map(({ icon: Icon, steps, color }) => (
              <div
                key={steps[0]}
                className="rounded-xl border border-white/8 bg-slate-900/40 p-4 hover:border-white/12 transition-colors"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Icon className={`w-4 h-4 flex-shrink-0 ${color}`} />
                </div>
                <div className="space-y-1.5">
                  {steps.map((step, i) => (
                    <div key={step} className="flex items-center gap-2">
                      {i > 0 && (
                        <div className="w-full flex items-center gap-1 -mt-0.5 pl-1">
                          <div className="w-px h-3 bg-white/8 ml-1" />
                        </div>
                      )}
                      <div className={`flex items-center gap-1.5 ${i === 0 ? "" : "pl-3"}`}>
                        {i > 0 && <ArrowRight className="w-2.5 h-2.5 text-slate-700 flex-shrink-0" />}
                        <span className={`text-xs leading-tight ${
                          i === 0 ? "text-white font-medium" :
                          i === steps.length - 1 ? color : "text-slate-400"
                        }`}>
                          {step}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tool cards */}
        <div className="mb-14">
          <p className="text-slate-500 text-xs font-semibold tracking-widest uppercase text-center mb-6">
            Automation tools & integrations
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {toolCards.map(({ icon: Icon, title, description, glow, accent, bg, border, badge }) => (
              <GlowCard key={title} glow={glow} padding="p-6" className="flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div className={`w-11 h-11 rounded-xl ${bg} border ${border} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${accent}`} />
                  </div>
                  {badge && (
                    <span className="text-[10px] font-medium px-2.5 py-1 rounded-full border border-slate-600/35 bg-slate-800/60 text-slate-500">
                      {badge}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-2">{title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{description}</p>
                </div>
              </GlowCard>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-2xl border border-violet-500/15 bg-gradient-to-r from-slate-900 via-violet-950/15 to-slate-900 p-8 md:p-10 text-center">
          <h3 className="text-white text-xl md:text-2xl font-bold mb-3">
            Automate your{" "}
            <span className="text-gradient-cyan">AI-powered workflow.</span>
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xl mx-auto">
            Bring your workflow idea. I&apos;ll design the automation pipeline and connect your AI
            agents to the right tools for your business.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <PrimaryButton
              href={`mailto:${siteConfig.contact.email}?subject=AI Workflow Automation`}
              variant="primary"
              size="lg"
              external
            >
              <ArrowRight className="w-4 h-4" />
              Discuss Your Workflow
            </PrimaryButton>
            <PrimaryButton href={siteConfig.contact.whatsappUrl} variant="secondary" size="lg" external>
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </PrimaryButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
