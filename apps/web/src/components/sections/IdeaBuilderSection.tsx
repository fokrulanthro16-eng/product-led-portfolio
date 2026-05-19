import { Lightbulb, ChevronRight, Package, Terminal, CheckCircle, Zap } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import PrimaryButton from "@/components/ui/PrimaryButton";

const steps = [
  {
    step: "01",
    title: "Drop Your Idea",
    description: "Describe your goal in plain language. What do you want your AI to do?",
    color: "from-cyan-500 to-cyan-400",
  },
  {
    step: "02",
    title: "Intelliyah Designs It",
    description: "The engine understands your goal, designs the assistant, and prepares the knowledge workflow.",
    color: "from-violet-500 to-violet-400",
  },
  {
    step: "03",
    title: "Package Generated",
    description: "A complete local-first AI package is assembled — ready to install and run privately.",
    color: "from-pink-500 to-pink-400",
  },
  {
    step: "04",
    title: "Run Locally",
    description: "Install the package. Run your custom AI assistant. No API key. No cloud. No lock-in.",
    color: "from-emerald-500 to-emerald-400",
  },
];

export default function IdeaBuilderSection() {
  return (
    <section id="idea-builder" className="py-28 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 glow-blob-cyan opacity-20 pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-xs font-medium tracking-widest uppercase mb-5">
              <Lightbulb className="w-3 h-3" />
              Flagship Feature
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
              From Idea to Local AI{" "}
              <span className="text-gradient-cyan">in Minutes.</span>
            </h2>
            <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-6">
              Drop your idea. Intelliyah understands the goal, designs a custom AI assistant,
              prepares the knowledge workflow, and previews a local-first package structure.
            </p>
            <div className="space-y-3 mb-8">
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
            <PrimaryButton href="/intelliyah#idea-builder" variant="primary" size="lg">
              <Zap className="w-4 h-4" />
              Try the Builder
            </PrimaryButton>
          </div>

          {/* Right: step flow */}
          <div className="space-y-4">
            {steps.map((step, idx) => (
              <div
                key={step.step}
                className="flex items-start gap-4 group"
              >
                {/* Step connector */}
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white text-xs font-bold shadow-lg flex-shrink-0`}>
                    {step.step}
                  </div>
                  {idx < steps.length - 1 && (
                    <div className="w-px h-8 bg-gradient-to-b from-white/10 to-transparent mt-1" />
                  )}
                </div>
                <div className="pt-1.5 pb-4">
                  <h3 className="text-white font-semibold text-base mb-1">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Code preview mockup */}
        <div className="mt-16 rounded-2xl border border-white/8 bg-slate-900/70 overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-3 border-b border-white/8 bg-slate-900/50">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <div className="flex items-center gap-2 ml-2">
              <Terminal className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-500 text-xs font-mono">generated-ai-assistant/</span>
            </div>
          </div>
          <div className="p-6 font-mono text-sm">
            <div className="flex items-center gap-3 mb-3">
              <Package className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              <span className="text-slate-400">intelliyah-assistant/</span>
            </div>
            <div className="pl-6 space-y-2 text-xs">
              {[
                { file: "assistant.py", color: "text-cyan-400" },
                { file: "knowledge/", color: "text-violet-400" },
                { file: "config.toml", color: "text-emerald-400" },
                { file: "requirements.txt", color: "text-slate-400" },
                { file: "README.md", color: "text-slate-400" },
              ].map(({ file, color }) => (
                <div key={file} className="flex items-center gap-2">
                  <ChevronRight className="w-3 h-3 text-slate-600" />
                  <span className={color}>{file}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-white/8">
              <div className="text-slate-500 text-xs mb-1"># Run your local AI assistant</div>
              <div className="text-green-400 text-xs">
                $ python assistant.py
              </div>
              <div className="text-slate-400 text-xs mt-1">
                ✓ Model loaded &nbsp;·&nbsp; ✓ Knowledge indexed &nbsp;·&nbsp;{" "}
                <span className="text-cyan-400">Ready.</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
