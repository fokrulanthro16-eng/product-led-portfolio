export const dynamic = "force-static";

function resolveReply(message: string): string {
  const m = message.toLowerCase();

  if (/\b(hello|hi|hey|good morning|good afternoon|howdy)\b/.test(m))
    return "Hello! I'm the Intelliyah AI assistant. Ask me about AI agent workflows, the Knowledge Vault, local-first AI, or anything in the Intelliyah product ecosystem.";

  if (/\b(custom ai|build|agent|workflow|pipeline|automat|orchestrat)\b/.test(m))
    return "Intelliyah can help shape your idea into an AI agent workflow. The full AI engine connection is being prepared — once live, it will orchestrate multi-step agent pipelines tailored to your use case.";

  if (/\b(document|rag|knowledge vault|knowledge|search|file|upload|vector|retriev|embed)\b/.test(m))
    return "Knowledge Vault support is planned for document memory, RAG retrieval, and vector search. Once the AI engine is connected, you will be able to upload documents and query them with precision.";

  if (/\b(local|offline|privac|no cloud|on.?device|own hardware|self.?host)\b/.test(m))
    return "The local-first runtime direction is Intelliyash — designed for on-device AI assistants with no cloud dependency. Privacy-first, zero lock-in, fully portable across machines.";

  if (/\b(price|cost|plan|free|paid|subscription|tier|billing)\b/.test(m))
    return "Intelliyah AI is currently in active development. Pricing and product tiers will be announced as the platform approaches public launch.";

  if (/\b(rust|python|stack|technolog|language|framework|supabase|backend)\b/.test(m))
    return "The Intelliyah AI engine is being built with Python for orchestration, Rust for performance-critical runtime layers, and Supabase for persistent memory and vector storage.";

  if (/\b(multimodal|vision|image|audio|video|voice)\b/.test(m))
    return "Multimodal processing — combining text, vision, and audio inputs — is a planned capability of the Intelliyah AI engine. The architecture is being designed to support it natively from day one.";

  if (/\b(contact|hire|work together|freelance|consult|collaborat|project)\b/.test(m))
    return "To discuss AI projects or collaborations, you can reach FOKRUL ISLAM directly via the contact section of this site. He is open to AI engineering projects and consulting engagements.";

  if (/\b(intelliyah|platform|product|ecosystem|suite|what (is|are|can))\b/.test(m))
    return "Intelliyah AI is a growing suite of tools built on one principle: AI should be accessible, private, and genuinely useful — combining agent orchestration, Knowledge Vault, local-first runtime, and multimodal processing.";

  return "The Intelliyah AI engine is being prepared for full integration. When connected, it will provide intelligent responses powered by local model inference, RAG retrieval, and multimodal reasoning. Is there something specific about the Intelliyah product I can help clarify?";
}

// POST handler — runs on real server deployments. Static export serves the GET response as fallback.
export async function POST(request: Request) {
  try {
    const body = await request.json() as { message?: string };
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!message) {
      return Response.json(
        { status: "error", reply: "No message provided." },
        { status: 400 }
      );
    }

    const reply = resolveReply(message);
    return Response.json({ status: "ok", reply, engine: "placeholder" });
  } catch {
    return Response.json(
      { status: "error", reply: "Unable to process the request." },
      { status: 400 }
    );
  }
}

// GET — exported as static JSON for static-export deployments
export async function GET() {
  return Response.json({
    status: "ready",
    message:
      "AI engine connection is being prepared. Use POST with { \"message\": string } to interact.",
    endpoint: "/api/chat",
    method: "POST",
    engine: "Intelliyash Runtime (integration in progress)",
    capabilities: [
      "Local model inference via Ollama",
      "RAG retrieval from Knowledge Vault",
      "Multimodal vision and audio processing",
      "Persistent agent memory via Supabase",
      "Gemini API fallback (Pro tier)",
    ],
  });
}
