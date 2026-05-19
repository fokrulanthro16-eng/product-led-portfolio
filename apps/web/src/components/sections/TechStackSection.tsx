import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

const techCategories = [
  {
    label: "AI & Intelligence",
    color: "text-cyan-400",
    borderColor: "border-cyan-500/20",
    items: ["Python", "Ollama", "Gemini API", "pgvector", "RAG", "WebLLM", "GGUF"],
  },
  {
    label: "Systems & Performance",
    color: "text-orange-400",
    borderColor: "border-orange-500/20",
    items: ["Rust", "Axum", "Tokio", "Candle", "WASM", "P2P", "Ratatui"],
  },
  {
    label: "Backend & APIs",
    color: "text-emerald-400",
    borderColor: "border-emerald-500/20",
    items: ["FastAPI", "Next.js API", "REST", "WebSocket", "Docker"],
  },
  {
    label: "Frontend & UI",
    color: "text-violet-400",
    borderColor: "border-violet-500/20",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Flutter"],
  },
  {
    label: "Data & Memory",
    color: "text-pink-400",
    borderColor: "border-pink-500/20",
    items: ["PostgreSQL", "Supabase", "MongoDB", "pgvector", "Vector DB"],
  },
  {
    label: "DevOps & Tools",
    color: "text-slate-400",
    borderColor: "border-slate-500/20",
    items: ["Git", "GitHub", "Docker", "Linux", "Cargo"],
  },
];

export default function TechStackSection() {
  return (
    <section id="tech" className="py-28 bg-slate-950 relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-700/40 to-transparent" />

      <Container>
        <SectionHeader
          eyebrow="Tech Arsenal"
          title="The Stack Behind"
          titleAccent="Real AI Systems."
          subtitle="Every tool chosen for a reason. Performance, privacy, and human-centricity guide every architectural decision."
          className="mb-16"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {techCategories.map(({ label, color, borderColor, items }) => (
            <div
              key={label}
              className="rounded-2xl border border-white/8 bg-slate-900/40 p-6 hover:border-white/12 transition-colors"
            >
              <h3 className={`${color} text-xs font-semibold tracking-widest uppercase mb-4 flex items-center gap-2`}>
                <div className={`w-1 h-4 rounded-full bg-current`} />
                {label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((tech) => (
                  <span
                    key={tech}
                    className={`px-3 py-1.5 rounded-lg border ${borderColor} bg-slate-800/50 text-slate-300 text-xs font-mono hover:text-white transition-colors`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Philosophy bar */}
        <div className="mt-12 rounded-2xl border border-white/8 bg-slate-900/30 p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xl font-bold">∞</span>
          </div>
          <div>
            <h4 className="text-white font-semibold text-base mb-1">
              Stack Philosophy
            </h4>
            <p className="text-slate-400 text-sm leading-relaxed">
              Rust for correctness and performance where it matters. Python for rapid AI prototyping
              and ML ecosystem access. TypeScript for safe, scalable frontends. The combination
              produces systems that are both fast and friendly.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
