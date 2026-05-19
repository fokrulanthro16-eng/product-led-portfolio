export const dynamic = "force-static";

export async function GET() {
  return Response.json({
    status: "preview",
    message:
      "Intelliyah AI agents endpoint — backend agent orchestration (Intelliyash Runtime) will connect here in a future release.",
    agents: [
      {
        id: "demo-support",
        name: "Support Assistant",
        description: "Answers customer questions from product documentation.",
        model: "llama3.2:local",
        status: "preview",
      },
      {
        id: "demo-researcher",
        name: "Research Summarizer",
        description: "Summarizes research papers and extracts key insights.",
        model: "mistral7b:local",
        status: "preview",
      },
    ],
    note: "This endpoint currently returns placeholder data. Real agent management will be handled by the Intelliyash Runtime.",
  });
}
