import { Database, Upload, Search, Lock, FileText, Brain, HardDrive, CheckCircle } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import GlowCard from "@/components/ui/GlowCard";
import PrimaryButton from "@/components/ui/PrimaryButton";

const features = [
  {
    icon: FileText,
    title: "Document Storage",
    description: "Upload PDFs, notes, and files. Your AI will read and remember them.",
  },
  {
    icon: Brain,
    title: "Agent Memory",
    description: "Persistent memory so your AI learns from every conversation.",
  },
  {
    icon: Search,
    title: "Vector Search",
    description: "Semantic search across your knowledge base — AI finds what matters.",
  },
  {
    icon: Lock,
    title: "Private by Design",
    description: "Your data stays in your vault. No external transmission required.",
  },
  {
    icon: HardDrive,
    title: "Local-First Storage",
    description: "Runs on your own infrastructure. Cloud sync is optional.",
  },
  {
    icon: Brain,
    title: "RAG Retrieval",
    description: "Accurate, grounded answers pulled from your own documents.",
  },
];

export default function KnowledgeVaultSection() {
  return (
    <section id="knowledge-vault" className="py-28 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
      <div className="absolute inset-0 glow-blob-violet opacity-25 pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: feature cards */}
          <div>
            <SectionHeader
              eyebrow="AI Knowledge Vault"
              title="Your Data."
              titleAccent="Your AI Memory."
              subtitle="Securely store documents, notes, agent memory, chat history, and vector-based knowledge so custom AI agents can search, remember, and answer from user-owned data."
              centered={false}
              className="mb-10"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map(({ icon: Icon, title, description }) => (
                <GlowCard key={title} glow="violet" padding="p-5">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-violet-400" />
                    </div>
                    <div>
                      <h4 className="text-white text-xs font-semibold mb-1">{title}</h4>
                      <p className="text-slate-500 text-xs leading-relaxed">{description}</p>
                    </div>
                  </div>
                </GlowCard>
              ))}
            </div>
          </div>

          {/* Right: vault UI mockup */}
          <div>
            <div className="rounded-2xl border border-violet-500/15 bg-slate-900/60 overflow-hidden shadow-[0_0_60px_rgba(139,92,246,0.06)]">
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/8 bg-slate-900/40">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-violet-400" />
                  <span className="text-white text-sm font-semibold">AI Knowledge Vault</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                  <span className="text-violet-400 text-xs">Indexed</span>
                </div>
              </div>

              {/* Upload zone */}
              <div className="p-5">
                <div className="rounded-xl border-2 border-dashed border-white/10 p-6 text-center hover:border-violet-500/30 transition-colors cursor-pointer group mb-5">
                  <Upload className="w-6 h-6 text-slate-500 mx-auto mb-2 group-hover:text-violet-400 transition-colors" />
                  <p className="text-slate-500 text-xs">
                    Drop documents, PDFs, or notes here
                  </p>
                  <p className="text-slate-600 text-xs mt-1">Supported: PDF, TXT, MD, DOCX</p>
                </div>

                {/* Stored files */}
                <div className="space-y-2.5">
                  {[
                    { name: "product-requirements.pdf", size: "2.4 MB", status: "indexed", type: "PDF" },
                    { name: "meeting-notes-2025.md", size: "48 KB", status: "indexed", type: "MD" },
                    { name: "knowledge-base.txt", size: "1.1 MB", status: "indexed", type: "TXT" },
                  ].map(({ name, size, status, type }) => (
                    <div
                      key={name}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-800/50 border border-white/5"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-violet-500/15 border border-violet-500/20 flex items-center justify-center">
                          <FileText className="w-3.5 h-3.5 text-violet-400" />
                        </div>
                        <div>
                          <p className="text-white text-xs font-medium leading-none mb-0.5">{name}</p>
                          <p className="text-slate-500 text-xs">{size}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-slate-600 text-xs font-mono">{type}</span>
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stats */}
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {[
                    { label: "Documents", value: "3" },
                    { label: "Vectors", value: "1,284" },
                    { label: "Searches", value: "47" },
                  ].map(({ label, value }) => (
                    <div
                      key={label}
                      className="rounded-xl bg-slate-800/50 border border-white/5 p-3 text-center"
                    >
                      <p className="text-white text-base font-bold">{value}</p>
                      <p className="text-slate-500 text-xs">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <PrimaryButton href="/intelliyah#knowledge-vault" variant="outline" size="md">
                <Database className="w-4 h-4" />
                Learn about the Knowledge Vault
              </PrimaryButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
