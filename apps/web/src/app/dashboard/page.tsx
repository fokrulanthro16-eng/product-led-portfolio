"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Zap,
  Lightbulb,
  Upload,
  Bot,
  MessageCircle,
  Package,
  Database,
  HardDrive,
  Cloud,
  Send,
  Plus,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Settings,
  Activity,
  Brain,
  Workflow,
  Lock,
  FlaskConical,
  BrainCircuit,
  Webhook,
} from "lucide-react";

const MODELS = [
  { id: "local-llama", label: "Llama 3.2 (Local)", mode: "local", status: "available" },
  { id: "local-mistral", label: "Mistral 7B (Local)", mode: "local", status: "available" },
  { id: "local-phi", label: "Phi-3 Mini (Local)", mode: "local", status: "available" },
  { id: "cloud-gemini", label: "Gemini 1.5 Flash (Cloud)", mode: "cloud", status: "pro" },
  { id: "cloud-gpt4", label: "GPT-4o (Cloud)", mode: "cloud", status: "pro" },
];

const MOCK_MESSAGES = [
  { role: "user", content: "Summarize the uploaded product requirements." },
  {
    role: "assistant",
    content:
      "Based on your uploaded documents, the key requirements are: (1) Local-first AI execution with no cloud dependency, (2) Automatic hardware detection for model selection, (3) Vector-powered knowledge retrieval from user documents...\n\n[Backend AI engine will connect here — this is a preview interface.]",
  },
];

export default function DashboardPage() {
  const [selectedModel, setSelectedModel] = useState(MODELS[0].id);
  const [mode, setMode] = useState<"local" | "cloud">("local");
  const [ideaText, setIdeaText] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [activeTab, setActiveTab] = useState<"idea" | "chat" | "vault" | "agents">("idea");

  const selectedModelObj = MODELS.find((m) => m.id === selectedModel) ?? MODELS[0];

  return (
    <div className="min-h-screen bg-slate-950 pt-16">
      {/* Dashboard Header */}
      <div className="border-b border-white/8 bg-slate-950/80 backdrop-blur-xl sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-lg overflow-hidden border border-cyan-500/20 bg-slate-900 flex-shrink-0">
                <Image
                  src="/images/intelliyash-logo.jpeg"
                  alt="Intelliyah AI"
                  width={24}
                  height={24}
                  style={{ objectFit: "contain", width: "100%", height: "100%" }}
                  unoptimized
                />
              </div>
              <span className="text-white font-semibold text-sm">Intelliyah Dashboard</span>
              <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-yellow-500/20 bg-yellow-500/5 text-yellow-400 text-xs">
                <AlertCircle className="w-3 h-3" />
                Preview — Backend AI engine connects later
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setMode("local")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    mode === "local"
                      ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25"
                      : "text-slate-500 hover:text-white"
                  }`}
                >
                  <HardDrive className="w-3 h-3" />
                  Local
                </button>
                <button
                  onClick={() => setMode("cloud")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    mode === "cloud"
                      ? "bg-sky-500/15 text-sky-400 border border-sky-500/25"
                      : "text-slate-500 hover:text-white"
                  }`}
                >
                  <Cloud className="w-3 h-3" />
                  Cloud
                </button>
              </div>
              <button className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-colors">
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 pb-0">
            {[
              { id: "idea", label: "Idea Drop Zone", icon: Lightbulb },
              { id: "chat", label: "Chat Playground", icon: MessageCircle },
              { id: "vault", label: "Knowledge Vault", icon: Database },
              { id: "agents", label: "Agent Builder", icon: Bot },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as typeof activeTab)}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium border-b-2 transition-colors -mb-px ${
                  activeTab === id
                    ? "text-cyan-400 border-cyan-400"
                    : "text-slate-500 border-transparent hover:text-slate-300"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Preview notice */}
        <div className="flex items-start gap-3 p-4 rounded-xl border border-yellow-500/15 bg-yellow-500/5 mb-6">
          <AlertCircle className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-yellow-400 text-sm font-medium mb-0.5">Frontend Preview Interface</p>
            <p className="text-slate-400 text-xs leading-relaxed">
              This is a frontend preview of the Intelliyah AI workspace. The backend AI engine
              (Intelliyash Runtime) will connect to this interface in a future release. All AI
              responses and module states shown are illustrative.
            </p>
          </div>
        </div>

        {/* Workspace Modules overview */}
        <div className="mb-8 rounded-2xl border border-white/8 bg-slate-900/30 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-white/8 bg-slate-900/40 flex items-center justify-between">
            <p className="text-white text-sm font-semibold">Workspace Modules</p>
            <span className="text-slate-600 text-xs">All modules · {new Date().getFullYear()}</span>
          </div>
          <div className="p-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {[
              { label: "Idea Drop Zone",         status: "preview",  color: "text-cyan-400",    bg: "bg-cyan-500/8",    border: "border-cyan-500/20" },
              { label: "Knowledge Vault",         status: "preview",  color: "text-violet-400",  bg: "bg-violet-500/8",  border: "border-violet-500/20" },
              { label: "Chat Interface",          status: "preview",  color: "text-cyan-400",    bg: "bg-cyan-500/8",    border: "border-cyan-500/20" },
              { label: "Agent Builder",           status: "preview",  color: "text-emerald-400", bg: "bg-emerald-500/8", border: "border-emerald-500/20" },
              { label: "Model Router",            status: "soon",     color: "text-slate-500",   bg: "bg-slate-800/50",  border: "border-slate-700/30" },
              { label: "Agent Plan",              status: "soon",     color: "text-slate-500",   bg: "bg-slate-800/50",  border: "border-slate-700/30" },
              { label: "Package Builder",         status: "soon",     color: "text-slate-500",   bg: "bg-slate-800/50",  border: "border-slate-700/30" },
              { label: "Agent Training Studio",   status: "soon",     color: "text-slate-500",   bg: "bg-slate-800/50",  border: "border-slate-700/30" },
              { label: "Automation Builder",      status: "soon",     color: "text-slate-500",   bg: "bg-slate-800/50",  border: "border-slate-700/30" },
              { label: "n8n Workflow Connector",  status: "soon",     color: "text-slate-500",   bg: "bg-slate-800/50",  border: "border-slate-700/30" },
              { label: "Vector Memory Manager",   status: "soon",     color: "text-slate-500",   bg: "bg-slate-800/50",  border: "border-slate-700/30" },
              { label: "Self-Boot Future Module", status: "future",   color: "text-pink-400",    bg: "bg-pink-500/8",    border: "border-pink-500/20" },
            ].map(({ label, status, color, bg, border }) => (
              <div
                key={label}
                className={`rounded-xl border ${border} ${bg} p-3 text-center ${status !== "preview" ? "opacity-55" : ""}`}
              >
                <p className={`${color} text-[11px] font-semibold leading-snug mb-1.5`}>{label}</p>
                <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${
                  status === "preview"
                    ? "text-cyan-400/70 bg-cyan-500/10 border border-cyan-500/15"
                    : status === "future"
                    ? "text-pink-400/60 bg-pink-500/8 border border-pink-500/15"
                    : "text-slate-600 bg-slate-800/60 border border-slate-700/30"
                }`}>
                  {status === "preview" ? "Preview" : status === "future" ? "Future" : "Coming soon"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Idea Drop Zone */}
        {activeTab === "idea" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-white font-bold text-xl mb-2 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-cyan-400" />
                Idea Drop Zone
              </h2>
              <p className="text-slate-400 text-sm mb-6">
                Describe your AI assistant idea. Intelliyah will design the system and generate a local package.
              </p>

              <div className="rounded-xl border border-cyan-500/20 bg-slate-900/60 p-5 mb-5">
                <label className="block text-slate-400 text-xs mb-2 font-medium">
                  Describe your idea
                </label>
                <textarea
                  value={ideaText}
                  onChange={(e) => setIdeaText(e.target.value)}
                  placeholder="E.g. A local AI assistant that helps me analyze customer support emails and generate draft responses based on my product documentation..."
                  className="w-full h-32 bg-transparent text-white text-sm placeholder-slate-600 resize-none outline-none leading-relaxed"
                />
                <div className="flex items-center justify-between pt-3 border-t border-white/5 mt-3">
                  <span className="text-slate-600 text-xs">{ideaText.length}/500 chars</span>
                  <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 text-xs font-bold">
                    <Zap className="w-3.5 h-3.5" />
                    Generate Package
                  </button>
                </div>
              </div>

              {/* Model picker */}
              <div>
                <label className="block text-slate-400 text-xs mb-2 font-medium">
                  Select Model ({mode === "local" ? "Local Mode" : "Cloud Mode"})
                </label>
                <div className="space-y-2">
                  {MODELS.filter((m) => m.mode === mode).map((model) => (
                    <button
                      key={model.id}
                      onClick={() => setSelectedModel(model.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl border text-sm transition-colors ${
                        selectedModel === model.id
                          ? "border-cyan-500/40 bg-cyan-500/8 text-white"
                          : "border-white/8 bg-slate-900/40 text-slate-400 hover:text-white hover:border-white/15"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${selectedModel === model.id ? "bg-cyan-400" : "bg-slate-600"}`} />
                        {model.label}
                      </div>
                      {model.status === "pro" && (
                        <span className="text-xs text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2 py-0.5 rounded-full">
                          Pro
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Generated Package Preview */}
            <div>
              <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                <Package className="w-4 h-4 text-violet-400" />
                Generated Package Preview
              </h3>
              <div className="rounded-xl border border-white/8 bg-slate-900/60 overflow-hidden">
                <div className="px-4 py-3 border-b border-white/8 bg-slate-900/40 flex items-center justify-between">
                  <span className="text-slate-400 text-xs font-mono">intelliyah-assistant/</span>
                  <span className="text-slate-600 text-xs">Preview</span>
                </div>
                <div className="p-5 font-mono text-xs space-y-2.5">
                  {[
                    { file: "assistant.py", type: "Python", color: "text-cyan-400" },
                    { file: "knowledge/docs/", type: "dir", color: "text-violet-400" },
                    { file: "config.toml", type: "Config", color: "text-emerald-400" },
                    { file: "requirements.txt", type: "Deps", color: "text-yellow-400" },
                    { file: "vector_store.db", type: "DB", color: "text-pink-400" },
                    { file: "README.md", type: "Docs", color: "text-slate-400" },
                  ].map(({ file, type, color }) => (
                    <div key={file} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ChevronRight className="w-3 h-3 text-slate-600" />
                        <span className={color}>{file}</span>
                      </div>
                      <span className="text-slate-600">{type}</span>
                    </div>
                  ))}
                </div>
                <div className="px-5 py-4 border-t border-white/8 bg-slate-900/30">
                  <div className="text-slate-500 text-xs mb-1"># Run your assistant</div>
                  <div className="text-green-400 text-xs">$ python assistant.py</div>
                  <div className="text-slate-400 text-xs mt-1">
                    ✓ Loaded &nbsp;·&nbsp; ✓ Indexed &nbsp;·&nbsp;{" "}
                    <span className="text-cyan-400">Ready.</span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { label: "Files", value: "6" },
                  { label: "Vectors", value: "—" },
                  { label: "Model", value: selectedModelObj.label.split(" ")[0] },
                ].map(({ label, value }) => (
                  <div key={label} className="rounded-xl border border-white/8 bg-slate-900/40 p-3 text-center">
                    <p className="text-white font-bold text-sm">{value}</p>
                    <p className="text-slate-500 text-xs">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Chat Playground */}
        {activeTab === "chat" && (
          <div className="max-w-3xl mx-auto">
            <div className="rounded-2xl border border-white/8 bg-slate-900/40 overflow-hidden flex flex-col" style={{ height: "60vh" }}>
              <div className="px-5 py-4 border-b border-white/8 flex items-center gap-3 bg-slate-900/50">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center">
                  <Bot className="w-3.5 h-3.5 text-white" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Intelliyah Assistant</p>
                  <p className="text-slate-500 text-xs">Model: {selectedModelObj.label}</p>
                </div>
                <div className="ml-auto flex items-center gap-1.5 text-slate-500 text-xs">
                  <Activity className="w-3 h-3" />
                  Preview mode
                </div>
              </div>

              <div className="flex-1 p-5 space-y-5 overflow-y-auto">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                  >
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      msg.role === "user"
                        ? "bg-cyan-500/20 text-cyan-400"
                        : "bg-violet-500/20 text-violet-400"
                    }`}>
                      {msg.role === "user" ? (
                        <span className="text-xs font-bold">U</span>
                      ) : (
                        <Bot className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <div className={`max-w-lg rounded-xl p-3.5 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-cyan-500/10 border border-cyan-500/20 text-slate-200"
                        : "bg-slate-800/60 border border-white/8 text-slate-300"
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-5 py-4 border-t border-white/8 bg-slate-900/30">
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-800/50 px-4 py-2.5">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask your AI assistant..."
                    className="flex-1 bg-transparent text-white text-sm placeholder-slate-600 outline-none"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && chatInput.trim()) {
                        setMessages((prev) => [
                          ...prev,
                          { role: "user", content: chatInput.trim() },
                          { role: "assistant", content: "Backend AI engine will connect here. This is a preview — real responses will come from the Intelliyash Runtime when deployed." },
                        ]);
                        setChatInput("");
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      if (chatInput.trim()) {
                        setMessages((prev) => [
                          ...prev,
                          { role: "user", content: chatInput.trim() },
                          { role: "assistant", content: "Backend AI engine will connect here. This is a preview — real responses will come from the Intelliyash Runtime when deployed." },
                        ]);
                        setChatInput("");
                      }
                    }}
                    className="w-7 h-7 rounded-lg bg-cyan-500 flex items-center justify-center text-slate-950 hover:bg-cyan-400 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Knowledge Vault Upload */}
        {activeTab === "vault" && (
          <div className="max-w-3xl mx-auto">
            <h2 className="text-white font-bold text-xl mb-2 flex items-center gap-2">
              <Database className="w-5 h-5 text-violet-400" />
              AI Knowledge Vault
            </h2>
            <p className="text-slate-400 text-sm mb-6">
              Upload documents, notes, or data files to build your AI&apos;s knowledge base.
            </p>

            <div className="rounded-2xl border-2 border-dashed border-white/10 p-10 text-center hover:border-violet-500/30 transition-colors cursor-pointer mb-6">
              <Upload className="w-8 h-8 text-slate-500 mx-auto mb-3" />
              <p className="text-white font-medium mb-1">Drop files here to upload</p>
              <p className="text-slate-500 text-sm">Supports PDF, TXT, MD, DOCX — max 50 MB</p>
            </div>

            <div className="space-y-3">
              {[
                { name: "product-docs.pdf", size: "2.4 MB", vectors: "1,284", status: "indexed" },
                { name: "faq-knowledge.md", size: "48 KB", vectors: "312", status: "indexed" },
                { name: "support-history.txt", size: "1.1 MB", vectors: "847", status: "indexing" },
              ].map(({ name, size, vectors, status }) => (
                <div
                  key={name}
                  className="flex items-center justify-between p-4 rounded-xl border border-white/8 bg-slate-900/40"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                      <Database className="w-4 h-4 text-violet-400" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">{name}</p>
                      <p className="text-slate-500 text-xs">{size} · {vectors} vectors</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {status === "indexed" ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-violet-400 border-t-transparent animate-spin" />
                    )}
                    <span className={`text-xs ${status === "indexed" ? "text-emerald-400" : "text-violet-400"}`}>
                      {status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Agent Builder */}
        {activeTab === "agents" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-white font-bold text-xl flex items-center gap-2">
                  <Bot className="w-5 h-5 text-cyan-400" />
                  Agent Builder
                </h2>
                <p className="text-slate-400 text-sm mt-1">Configure and manage your custom AI agents.</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 border border-white/10 text-slate-300 text-sm hover:bg-slate-700 hover:text-white transition-colors">
                <Plus className="w-4 h-4" />
                New Agent
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  name: "Support Assistant",
                  description: "Answers customer questions from product docs",
                  model: "Llama 3.2",
                  docs: 3,
                  status: "active",
                },
                {
                  name: "Research Summarizer",
                  description: "Summarizes research papers and extracts key insights",
                  model: "Mistral 7B",
                  docs: 7,
                  status: "active",
                },
                {
                  name: "Code Reviewer",
                  description: "Reviews code and suggests improvements from best practices",
                  model: "Phi-3 Mini",
                  docs: 2,
                  status: "draft",
                },
              ].map(({ name, description, model, docs, status }) => (
                <div
                  key={name}
                  className="rounded-xl border border-white/8 bg-slate-900/40 p-5 hover:border-white/15 transition-colors cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-white/8 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-cyan-400" />
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${
                      status === "active"
                        ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
                        : "text-slate-400 bg-slate-700/40 border-slate-600/30"
                    }`}>
                      {status}
                    </span>
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-1">{name}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed mb-4">{description}</p>
                  <div className="flex items-center gap-3 text-xs text-slate-600">
                    <span className="font-mono">{model}</span>
                    <span>·</span>
                    <span>{docs} docs</span>
                  </div>
                </div>
              ))}

              {/* Add new card */}
              <div className="rounded-xl border-2 border-dashed border-white/8 p-5 flex flex-col items-center justify-center text-center hover:border-cyan-500/20 transition-colors cursor-pointer group min-h-[160px]">
                <div className="w-9 h-9 rounded-xl bg-slate-800 border border-white/8 flex items-center justify-center mb-3 group-hover:border-cyan-500/20 transition-colors">
                  <Plus className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                </div>
                <p className="text-slate-500 text-sm group-hover:text-slate-300 transition-colors">
                  Create new agent
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Future Modules — Self-Boot Virtual Self */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="rounded-2xl border border-violet-500/15 bg-slate-900/30 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/8 bg-slate-900/40">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                <Brain className="w-4 h-4 text-violet-400" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">Self-Boot Virtual Self</p>
                <p className="text-violet-400/70 text-xs">Future Product Vision</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full border border-slate-600/40 bg-slate-800/60 text-slate-500 text-xs font-medium">
              Coming Soon
            </span>
          </div>

          {/* Module cards */}
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                icon: Brain,
                label: "Personal Knowledge Memory",
                desc: "Learns from documents, notes, and project context",
                color: "text-cyan-400",
                bg: "bg-cyan-500/8",
                border: "border-cyan-500/15",
              },
              {
                icon: Workflow,
                label: "Shadow Agent Workflow",
                desc: "Parallel agent layer for tasks, planning, and research",
                color: "text-violet-400",
                bg: "bg-violet-500/8",
                border: "border-violet-500/15",
              },
              {
                icon: Lock,
                label: "Local-First Personal AI",
                desc: "Private memory, local intelligence, user-owned data",
                color: "text-emerald-400",
                bg: "bg-emerald-500/8",
                border: "border-emerald-500/15",
              },
              {
                icon: FlaskConical,
                label: "Future Robotic Embodiment",
                desc: "Long-term research toward physical AI assistants",
                color: "text-pink-400",
                bg: "bg-pink-500/8",
                border: "border-pink-500/15",
              },
              {
                icon: BrainCircuit,
                label: "Agent Training Studio",
                desc: "Train agents with documents, RAG, and workflow rules",
                color: "text-cyan-400",
                bg: "bg-cyan-500/8",
                border: "border-cyan-500/15",
              },
              {
                icon: Webhook,
                label: "Automation Builder",
                desc: "n8n, Supabase Functions, and workflow pipelines",
                color: "text-violet-400",
                bg: "bg-violet-500/8",
                border: "border-violet-500/15",
              },
            ].map(({ icon: Icon, label, desc, color, bg, border }) => (
              <div
                key={label}
                className={`relative rounded-xl border ${border} ${bg} p-4 opacity-55 cursor-not-allowed`}
              >
                <div className="absolute top-3 right-3">
                  <Lock className="w-3 h-3 text-slate-700" />
                </div>
                <div className={`w-8 h-8 rounded-lg ${bg} border ${border} flex items-center justify-center mb-3`}>
                  <Icon className={`w-4 h-4 ${color}`} />
                </div>
                <p className="text-white text-xs font-semibold mb-1 pr-4 leading-snug">{label}</p>
                <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="px-6 pb-5 flex items-center gap-2 text-slate-600 text-xs">
            <FlaskConical className="w-3 h-3" />
            Future product vision — not a current finished module
          </div>
        </div>
      </div>
    </div>
  );
}
