export interface Project {
  title: string;
  description: string;
  tech: string[];
  category: "ai-agent" | "rust" | "multimodal" | "local-ai" | "mobile";
  githubSlug?: string;
  highlight?: boolean;
}

export const projects: Project[] = [
  {
    title: "Aivora",
    description:
      "Autonomous Multimodal AI OS with Supabase pgvector RAG, local embeddings, citations, and WebLLM-ready browser AI.",
    tech: ["Python", "Next.js", "Supabase", "pgvector", "WebLLM"],
    category: "ai-agent",
    highlight: true,
  },
  {
    title: "Intelliyash",
    description:
      "Self-optimizing local AI runtime for low-end machines, designed to detect hardware and select the best model automatically.",
    tech: ["Python", "Rust", "Ollama", "GGUF"],
    category: "local-ai",
    highlight: true,
  },
  {
    title: "Clairvoyant",
    description:
      "Multimodal Vision AI agent bridging Anthropology and Tech to assist visually impaired users.",
    tech: ["Python", "Vision AI", "Gemini API", "FastAPI"],
    category: "multimodal",
    highlight: true,
  },
  {
    title: "distributed-ai-tensor-runtime",
    description:
      "Rust-based distributed tensor runtime core with Candle compute, P2P foundation, ResourceGuard, WASM policy, telemetry, and dashboard.",
    tech: ["Rust", "Candle", "WASM", "P2P", "Tokio"],
    category: "rust",
    highlight: true,
  },
  {
    title: "Synapse Overlord",
    description:
      "Local-first offline AI project builder dashboard using Rust, Axum, Ratatui, and deterministic local generation.",
    tech: ["Rust", "Axum", "Ratatui", "TUI"],
    category: "local-ai",
  },
  {
    title: "Sapience-AI",
    description:
      "Local-first AI wellness monitoring system using Flutter, FastAPI, and Python local AI.",
    tech: ["Flutter", "FastAPI", "Python", "Dart"],
    category: "mobile",
  },
];

export interface Product {
  title: string;
  description: string;
  detail: string;
  badge?: string;
}

export const products: Product[] = [
  {
    title: "Intelliyah AI",
    description: "Universal AI agent builder for everyone.",
    detail:
      "Build, configure, and deploy intelligent AI agents without writing a single line of backend code.",
    badge: "Core Product",
  },
  {
    title: "Idea-to-Local-AI Builder",
    description: "Drop an idea and generate a local-first AI assistant.",
    detail:
      "Describe your goal. Intelliyah designs the assistant, prepares the knowledge workflow, and packages it for local deployment.",
    badge: "Flagship Feature",
  },
  {
    title: "AI Knowledge Vault",
    description: "Store documents, memory, and vector knowledge for custom AI agents.",
    detail:
      "Securely store documents, notes, agent memory, chat history, and vector-based knowledge for AI retrieval.",
  },
  {
    title: "Intelliyash Runtime",
    description: "Future local AI runtime engine for low-end and private machines.",
    detail:
      "Detects hardware capabilities and selects the optimal model. Designed for devices that cannot afford cloud dependency.",
    badge: "Coming Soon",
  },
];

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export const services: Service[] = [
  {
    title: "Custom AI Agent Development",
    description: "End-to-end intelligent agent systems tailored to your workflow.",
    icon: "Bot",
  },
  {
    title: "PDF / Document Chatbot",
    description: "Conversational AI that reads, understands, and answers from your documents.",
    icon: "FileText",
  },
  {
    title: "RAG Knowledge Base AI",
    description: "Vector-powered retrieval systems that give AI accurate, grounded memory.",
    icon: "Database",
  },
  {
    title: "Local-First AI Workflow",
    description: "Private, offline-capable AI systems — no cloud dependency.",
    icon: "HardDrive",
  },
  {
    title: "Full-Stack AI Web App",
    description: "React/Next.js + Python/Rust AI apps from design to deployment.",
    icon: "Globe",
  },
  {
    title: "AI SaaS MVP Development",
    description: "Launch your AI product idea as a polished SaaS in weeks.",
    icon: "Rocket",
  },
  {
    title: "Multimodal AI Prototype",
    description: "Vision, audio, and text AI systems working together in one product.",
    icon: "Layers",
  },
  {
    title: "AI Knowledge Storage / Memory",
    description: "Persistent agent memory systems with vector search and retrieval.",
    icon: "Brain",
  },
  {
    title: "Rust/Python AI Engine Architecture",
    description: "High-performance AI infrastructure built with Rust and Python.",
    icon: "Cpu",
  },
  {
    title: "Custom AI Agent Training",
    description: "Knowledge training for custom agents using RAG, vector memory, documents, and workflow rules.",
    icon: "BrainCircuit",
  },
  {
    title: "AI Workflow Automation",
    description: "Connect AI agents with n8n, Supabase Functions, Python workers, and business pipelines.",
    icon: "Workflow",
  },
  {
    title: "n8n Workflow Integration",
    description: "Automated workflows connecting apps, APIs, databases, and AI agents via n8n.",
    icon: "Webhook",
  },
  {
    title: "Business Process Automation",
    description: "End-to-end automation of business workflows with AI classification, routing, and actions.",
    icon: "Repeat",
  },
  {
    title: "RAG + Vector Memory Setup",
    description: "Complete setup of retrieval-augmented generation with Supabase pgvector and embeddings.",
    icon: "Database",
  },
];
