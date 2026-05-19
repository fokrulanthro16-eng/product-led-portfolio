import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Zap,
  CheckCircle,
  ArrowRight,
  Lightbulb,
  Database,
  HardDrive,
  Cloud,
  Shield,
  Bot,
  Rocket,
  Mail,
  MessageCircle,
  Star,
  Globe,
  Lock,
  Cpu,
  FlaskConical,
  Satellite,
  Plane,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import GlowCard from "@/components/ui/GlowCard";
import PrimaryButton from "@/components/ui/PrimaryButton";
import FutureRoadmapSection from "@/components/sections/FutureRoadmapSection";
import SelfBootSection from "@/components/sections/SelfBootSection";
import AgentTrainingSection from "@/components/sections/AgentTrainingSection";
import WorkflowAutomationSection from "@/components/sections/WorkflowAutomationSection";
import RocketLaunch from "@/components/interactive/RocketLaunch";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Intelliyah AI — The Future in Action",
  description:
    "Universal AI agent builder. No API key. No complex setup. No cloud lock-in. Build local-first AI assistants from any idea.",
};

const problems = [
  "AI tools require cloud API keys and ongoing subscription costs",
  "Setup is complex — models, servers, configurations, credentials",
  "Your data leaves your machine and goes to third-party clouds",
  "Generic AI assistants don't understand your specific domain",
  "Building a custom AI requires deep ML engineering knowledge",
];

const solutions = [
  {
    icon: HardDrive,
    title: "Runs Locally",
    description: "AI stays on your machine. Zero cloud dependency. Full data privacy.",
  },
  {
    icon: Lightbulb,
    title: "Idea-to-AI Builder",
    description: "Describe your goal. Get a complete, runnable local AI package.",
  },
  {
    icon: Database,
    title: "Knowledge Vault",
    description: "Upload documents. AI indexes, remembers, and retrieves from your data.",
  },
  {
    icon: Bot,
    title: "Custom Agents",
    description: "Purpose-built agents for your workflow — not generic chatbots.",
  },
  {
    icon: Lock,
    title: "Privacy First",
    description: "Your data never leaves your environment. No logging. No telemetry.",
  },
  {
    icon: Globe,
    title: "Universal Format",
    description: "Generated packages work across Linux, macOS, and Windows.",
  },
];

const useCases = [
  {
    title: "Researchers & Writers",
    description:
      "Upload your research papers, notes, and references. Build a personal AI that answers from your own knowledge base.",
    icon: FlaskConical,
    glow: "cyan" as const,
  },
  {
    title: "Small Business Owners",
    description:
      "Create a document chatbot for your products, FAQs, and internal knowledge — no technical setup required.",
    icon: Globe,
    glow: "violet" as const,
  },
  {
    title: "Developers & Engineers",
    description:
      "Build local AI tools for code review, documentation, and workflow automation without cloud API costs.",
    icon: Cpu,
    glow: "pink" as const,
  },
  {
    title: "Healthcare & Wellness",
    description:
      "Private, local-first AI systems that process sensitive medical data without any cloud exposure.",
    icon: Shield,
    glow: "cyan" as const,
  },
  {
    title: "Educators & Students",
    description:
      "Build custom study assistants that learn from your course materials and answer domain-specific questions.",
    icon: Star,
    glow: "violet" as const,
  },
  {
    title: "Enterprise & Teams",
    description:
      "Deploy private AI agents with team-ready workspaces and custom knowledge bases — no vendor lock-in.",
    icon: Rocket,
    glow: "pink" as const,
  },
];

const pricingPlans = [
  {
    name: "Free",
    subtitle: "Hobby",
    price: "$0",
    period: "",
    description: "Start building local-first AI projects and explore the platform.",
    features: [
      "Local-first experiments",
      "Basic agent builder",
      "Manual package export",
      "Community support",
      "Up to 3 agents",
    ],
    cta: "Request Early Access",
    ctaHref: `mailto:${siteConfig.contact.email}?subject=Intelliyah Early Access`,
    highlight: false,
  },
  {
    name: "Pro",
    subtitle: "",
    price: "$19",
    period: "/month",
    description: "For builders who want more power and flexibility.",
    features: [
      "Everything in Free",
      "Cloud orchestration layer",
      "Advanced agent memory",
      "Priority package generation",
      "Gemini API fallback",
      "Team-ready workspace",
      "Unlimited agents",
      "Priority support",
    ],
    cta: "Join Pro Waitlist",
    ctaHref: `mailto:${siteConfig.contact.email}?subject=Intelliyah Pro Waitlist`,
    highlight: true,
  },
  {
    name: "Custom",
    subtitle: "Enterprise",
    price: "Custom",
    period: "",
    description: "For advanced deployments, private AI infrastructure, and enterprise needs.",
    features: [
      "Everything in Pro",
      "Advanced local AI engine",
      "Business automation workflows",
      "Private deployment support",
      "Custom AI engine architecture",
      "Rust/Python engine customization",
      "Dedicated engineering support",
      "SLA & onboarding",
    ],
    cta: "Contact for Pricing",
    ctaHref: `mailto:${siteConfig.contact.email}?subject=Intelliyah Custom Enterprise`,
    highlight: false,
  },
];

export default function IntelliyahPage() {
  return (
    <div className="bg-slate-950 min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden hero-grid">
        <div className="absolute top-0 -left-64 w-[800px] h-[800px] glow-blob-cyan rounded-full opacity-60 pointer-events-none" />
        <div className="absolute bottom-0 -right-64 w-[600px] h-[600px] glow-blob-violet rounded-full opacity-50 pointer-events-none" />

        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Intelliyash product logo */}
            <div className="flex justify-center mb-8">
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-cyan-500/25 bg-slate-900 shadow-[0_0_40px_rgba(6,182,212,0.2)]">
                <Image
                  src="/images/intelliyash-logo.jpeg"
                  alt="Intelliyah AI"
                  fill
                  style={{ objectFit: "contain" }}
                  unoptimized
                  priority
                />
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/25 bg-cyan-500/5 text-cyan-400 text-xs font-medium tracking-wide mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Intelliyah AI · Powered by Intelliyash Runtime
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight mb-5">
              Build custom AI agents from{" "}
              <span className="text-gradient-brand">ideas, documents, and workflows.</span>
            </h1>

            <p className="text-slate-400 text-base md:text-xl leading-relaxed max-w-2xl mx-auto mb-4">
              No API key. No complex setup. No cloud lock-in.
            </p>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-xl mx-auto mb-8">
              Intelliyah AI is a local-first agent builder — design, package, and run custom AI
              assistants entirely on your own hardware.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <PrimaryButton href="#idea-builder" variant="primary" size="lg">
                <Lightbulb className="w-4 h-4" />
                Try the Idea Builder
              </PrimaryButton>
              <PrimaryButton href="#pricing" variant="secondary" size="lg">
                View Pricing
                <ArrowRight className="w-4 h-4" />
              </PrimaryButton>
            </div>

            {/* Proof pills */}
            <div className="flex flex-wrap justify-center gap-3 text-xs text-slate-500">
              {[
                "No API key required",
                "Runs 100% locally",
                "Zero cloud lock-in",
                "Private by design",
              ].map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/8 bg-slate-900/60"
                >
                  <CheckCircle className="w-3 h-3 text-cyan-400" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Problem */}
      <section className="py-24 bg-slate-950">
        <Container>
          <div className="max-w-3xl mx-auto">
            <SectionHeader
              eyebrow="The Problem"
              title="AI Should Be Accessible."
              titleAccent="It Isn't Yet."
              subtitle="Current AI tools create unnecessary complexity, cost, and risk for people who just want to build something useful."
              className="mb-12"
            />
            <div className="space-y-3">
              {problems.map((problem) => (
                <div
                  key={problem}
                  className="flex items-start gap-3 p-4 rounded-xl border border-red-500/10 bg-red-500/5"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                  <p className="text-slate-400 text-sm">{problem}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Solution */}
      <section className="py-24 bg-slate-950 relative">
        <div className="absolute inset-0 glow-blob-cyan opacity-15 pointer-events-none" />
        <Container className="relative z-10">
          <SectionHeader
            eyebrow="The Solution"
            title="Intelliyah Makes AI"
            titleAccent="Simple."
            subtitle="Every product in the Intelliyah ecosystem is designed to remove a barrier — so you can focus on what you want to build."
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {solutions.map(({ icon: Icon, title, description }) => (
              <GlowCard key={title} glow="cyan" padding="p-6">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-white font-semibold text-base mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
              </GlowCard>
            ))}
          </div>
        </Container>
      </section>

      {/* Agent Training */}
      <AgentTrainingSection />

      {/* Idea Builder preview */}
      <section id="idea-builder" className="py-24 bg-slate-950 relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-xs font-medium mb-5">
                <Lightbulb className="w-3 h-3" />
                Idea Drop Zone
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-tight">
                From Idea to Local AI{" "}
                <span className="text-gradient-cyan">in Minutes.</span>
              </h2>
              <p className="text-slate-400 text-base leading-relaxed mb-6">
                Drop your idea. Intelliyah understands the goal, designs a custom AI
                assistant, prepares the knowledge workflow, and previews a local-first
                package structure.
              </p>
              <div className="space-y-2.5 mb-8">
                {[
                  "No API key required",
                  "No complex setup or configuration",
                  "No cloud lock-in — runs 100% locally",
                  "Just install the generated package and run",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <PrimaryButton href="/dashboard" variant="primary">
                Preview the Dashboard
                <ArrowRight className="w-4 h-4" />
              </PrimaryButton>
            </div>

            {/* Mockup */}
            <div className="rounded-2xl border border-cyan-500/15 bg-slate-900/60 overflow-hidden">
              <div className="px-5 py-4 border-b border-white/8 bg-slate-900/50 flex items-center gap-3">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center">
                  <Zap className="w-3 h-3 text-white" />
                </div>
                <span className="text-white text-sm font-semibold">Idea Drop Zone</span>
              </div>
              <div className="p-6">
                <div className="rounded-xl border-2 border-dashed border-cyan-500/20 p-5 mb-5 bg-cyan-500/3">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-white text-sm font-medium mb-1">Your idea:</p>
                      <p className="text-slate-400 text-sm italic">
                        "A local AI assistant that helps me analyze my customer support
                        tickets and suggest responses based on my product documentation."
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { label: "Goal detected", value: "Support ticket analysis", done: true },
                    { label: "Agent type", value: "Document RAG + Response Generator", done: true },
                    { label: "Knowledge prep", value: "PDF ingestion pipeline ready", done: true },
                    { label: "Package structure", value: "Generating local bundle...", done: false },
                  ].map(({ label, value, done }) => (
                    <div
                      key={label}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-800/50 border border-white/5"
                    >
                      <div>
                        <p className="text-slate-500 text-xs">{label}</p>
                        <p className="text-white text-sm font-medium">{value}</p>
                      </div>
                      {done ? (
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Knowledge Vault */}
      <section id="knowledge-vault" className="py-24 bg-slate-950 relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
        <Container>
          <div className="max-w-2xl mx-auto text-center mb-14">
            <SectionHeader
              eyebrow="AI Knowledge Vault"
              title="Your Data."
              titleAccent="Your AI Memory."
              subtitle="Securely store documents, notes, agent memory, and vector-based knowledge so AI agents can search, remember, and answer from your owned data."
            />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Database, label: "Documents", desc: "PDFs, notes, markdown" },
              { icon: Bot, label: "Agent Memory", desc: "Persistent chat context" },
              { icon: Shield, label: "Private Storage", desc: "Zero external transfer" },
              { icon: HardDrive, label: "Local Index", desc: "pgvector RAG engine" },
            ].map(({ icon: Icon, label, desc }) => (
              <GlowCard key={label} glow="violet" padding="p-6" className="text-center">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5 text-violet-400" />
                </div>
                <p className="text-white font-semibold text-sm mb-1">{label}</p>
                <p className="text-slate-500 text-xs">{desc}</p>
              </GlowCard>
            ))}
          </div>
        </Container>
      </section>

      {/* Local vs Cloud */}
      <section className="py-24 bg-slate-950">
        <Container>
          <SectionHeader
            eyebrow="Local vs Cloud AI"
            title="Why Local-First"
            titleAccent="Wins."
            className="mb-14"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/3 p-8">
              <div className="flex items-center gap-2 mb-6">
                <HardDrive className="w-5 h-5 text-emerald-400" />
                <h3 className="text-white font-bold text-lg">Local AI (Intelliyah)</h3>
                <span className="ml-auto px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-medium">Our Approach</span>
              </div>
              <div className="space-y-3">
                {[
                  "Runs on your hardware, zero cloud cost",
                  "Complete data privacy — nothing leaves",
                  "Works offline, no internet dependency",
                  "No API key or subscription needed",
                  "Customized to your exact workflow",
                  "Full control over model and memory",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-slate-300 text-sm">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-700/40 bg-slate-900/30 p-8">
              <div className="flex items-center gap-2 mb-6">
                <Cloud className="w-5 h-5 text-slate-500" />
                <h3 className="text-slate-400 font-bold text-lg">Cloud AI</h3>
              </div>
              <div className="space-y-3">
                {[
                  "Ongoing API costs that scale with usage",
                  "Data processed on third-party servers",
                  "Requires internet for every query",
                  "API keys, rate limits, and quotas",
                  "Generic responses, not domain-specific",
                  "Vendor lock-in risk at any time",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-slate-500 text-sm">
                    <div className="w-3.5 h-3.5 rounded-full border border-slate-600 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Use Cases */}
      <section className="py-24 bg-slate-950 relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-pink-500/20 to-transparent" />
        <Container>
          <SectionHeader
            eyebrow="Who It's For"
            title="Built for Everyone"
            titleAccent="Who Builds."
            subtitle="Whether you're a researcher, developer, business owner, or student — Intelliyah meets you where you are."
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {useCases.map(({ icon: Icon, title, description, glow }) => (
              <GlowCard key={title} glow={glow} padding="p-6">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-white/8 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-white font-semibold text-base mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
              </GlowCard>
            ))}
          </div>
        </Container>
      </section>

      {/* Workflow Automation */}
      <WorkflowAutomationSection />

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-slate-950 relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
        <div className="absolute inset-0 glow-blob-cyan opacity-10 pointer-events-none" />

        <Container className="relative z-10">
          <SectionHeader
            eyebrow="Pricing"
            title="Simple, Transparent"
            titleAccent="Pricing."
            subtitle="Planned tiers for when the platform launches. Contact us now to get early access or discuss custom needs."
            className="mb-4"
          />
          <div className="flex justify-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-500/20 bg-yellow-500/5 text-yellow-400/80 text-xs font-medium">
              <FlaskConical className="w-3.5 h-3.5" />
              Platform in active development — pricing subject to change at launch
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map(({ name, subtitle, price, period, description, features, cta, ctaHref, highlight }) => (
              <div
                key={name}
                className={`rounded-2xl border p-8 flex flex-col transition-all duration-300 ${
                  highlight
                    ? "border-cyan-500/40 bg-gradient-to-b from-cyan-500/8 to-slate-900/60 shadow-[0_0_40px_rgba(6,182,212,0.1)] relative"
                    : "border-white/8 bg-slate-900/40"
                }`}
              >
                {highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 text-xs font-bold">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-white font-bold text-3xl">{price}</span>
                    {period && <span className="text-slate-400 text-sm">{period}</span>}
                  </div>
                  <h3 className="text-white font-bold text-xl">
                    {name}
                    {subtitle && <span className="text-slate-500 font-normal text-base ml-1">· {subtitle}</span>}
                  </h3>
                  <p className="text-slate-400 text-sm mt-2 leading-relaxed">{description}</p>
                </div>
                <div className="flex-1 space-y-2.5 mb-8">
                  {features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2.5">
                      <CheckCircle className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                      <span className="text-slate-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <a
                  href={ctaHref}
                  className={`block text-center py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    highlight
                      ? "bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 hover:from-cyan-400 hover:to-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.25)]"
                      : "border border-white/15 text-white hover:bg-white/5"
                  }`}
                >
                  {cta}
                </a>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Future Roadmap */}
      <FutureRoadmapSection />

      {/* Self-Boot Virtual Self teaser */}
      <SelfBootSection />

      {/* CTA */}
      <section className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
        <div className="absolute inset-0 glow-blob-violet opacity-20 pointer-events-none" />

        <Container className="relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/25 bg-cyan-500/5 text-cyan-400 text-xs font-medium mb-6">
              <Zap className="w-3.5 h-3.5" />
              Start Building Today
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
              Ready to build your{" "}
              <span className="text-gradient-brand">local AI?</span>
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-8">
              Get in touch to discuss your project, request early access, or start with
              a custom AI system consultation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <PrimaryButton
                href={`mailto:${siteConfig.contact.email}?subject=Intelliyah AI Project`}
                variant="primary"
                size="lg"
                external
              >
                <Mail className="w-4 h-4" />
                Get Started
              </PrimaryButton>
              <PrimaryButton
                href={siteConfig.contact.whatsappUrl}
                variant="secondary"
                size="lg"
                external
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Chat
              </PrimaryButton>
            </div>

            <div className="pt-8 border-t border-white/8 flex justify-center">
              <RocketLaunch />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
