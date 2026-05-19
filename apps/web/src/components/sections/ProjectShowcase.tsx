import { ExternalLink, GitBranch, Code, Cpu, Globe, Eye, Server, Layers } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import GlowCard from "@/components/ui/GlowCard";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";

const categoryIconMap: Record<string, React.ElementType> = {
  "ai-agent": Layers,
  "rust": Cpu,
  "multimodal": Eye,
  "local-ai": Server,
  "mobile": Globe,
};

const categoryColorMap: Record<string, string> = {
  "ai-agent": "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  "rust": "text-orange-400 bg-orange-500/10 border-orange-500/20",
  "multimodal": "text-violet-400 bg-violet-500/10 border-violet-500/20",
  "local-ai": "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  "mobile": "text-pink-400 bg-pink-500/10 border-pink-500/20",
};

const categoryLabelMap: Record<string, string> = {
  "ai-agent": "AI Agent",
  "rust": "Rust Engine",
  "multimodal": "Multimodal",
  "local-ai": "Local AI",
  "mobile": "Mobile AI",
};

export default function ProjectShowcase() {
  const highlighted = projects.filter((p) => p.highlight);
  const rest = projects.filter((p) => !p.highlight);

  return (
    <section id="projects" className="py-28 bg-slate-950 relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      <Container>
        <SectionHeader
          eyebrow="Real GitHub Engineering"
          title="Built in Public."
          titleAccent="Real Systems."
          subtitle="Not prototypes. These are engineered systems with real AI stacks, real distributed architectures, and real use cases."
          className="mb-4"
        />
        <div className="flex justify-center mb-12">
          <a
            href={siteConfig.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-slate-900 text-slate-400 text-sm hover:text-white hover:border-white/20 transition-colors"
          >
            <GitBranch className="w-4 h-4" />
            github.com/fokrulanthro16-eng
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Highlighted projects — larger cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {highlighted.slice(0, 2).map((project) => {
            const Icon = categoryIconMap[project.category] ?? Code;
            const colorClass = categoryColorMap[project.category] ?? "text-cyan-400 bg-cyan-500/10 border-cyan-500/20";
            const label = categoryLabelMap[project.category] ?? project.category;

            return (
              <GlowCard key={project.title} glow="cyan" padding="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 border border-white/8 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <span className={`text-xs font-medium px-3 py-1 rounded-full border ${colorClass}`}>
                    {label}
                  </span>
                </div>
                <h3 className="text-white font-bold text-xl mb-3">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 border border-white/8 text-slate-400 text-xs font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </GlowCard>
            );
          })}
        </div>

        {/* Remaining highlighted + rest */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[...highlighted.slice(2), ...rest].map((project) => {
            const Icon = categoryIconMap[project.category] ?? Code;
            const colorClass = categoryColorMap[project.category] ?? "text-cyan-400 bg-cyan-500/10 border-cyan-500/20";
            const label = categoryLabelMap[project.category] ?? project.category;

            return (
              <GlowCard key={project.title} glow="violet" padding="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-lg bg-slate-800 border border-white/8 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-violet-400" />
                  </div>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${colorClass}`}>
                    {label}
                  </span>
                </div>
                <h3 className="text-white font-semibold text-sm mb-2 leading-tight">
                  {project.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-slate-800 text-slate-500 text-xs font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </GlowCard>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
