export default function Projects() {
  const projects = [
    {
      name: "Multi-Agent Collaboration System",
      desc: "AI agents that plan, code, and collaborate to deliver results in real-time.",
      features: [
        "Goal decomposition and task orchestration",
        "Autonomous coding and review loops",
        "Real-time status updates and artifacts",
      ],
      stack: "LangGraph • Node.js • React",
      url: "https://multi-agent.dummy-url.com",
    },
    {
      name: "RAG Chatbot",
      desc: "Retrieval-Augmented chatbot that answers questions from documents.",
      features: [
        "Chunking + embeddings for accurate retrieval",
        "Source-cited answers",
        "Support for PDFs, URLs, and text",
      ],
      stack: "Node.js • Python • FAISS",
      url: "https://rag-bot.dummy-url.com",
    },
    {
      name: "Proposal Writer Agent",
      desc: "AI agent that drafts personalized Upwork proposals on your behalf.",
      features: [
        "Parses job posts and matches skills",
        "Generates tailored proposals",
        "Keeps tone and length on-brand",
      ],
      stack: "LangChain • OpenAI • Express",
      url: "https://proposal-ai.dummy-url.com",
    },
    {
      name: "Business Automation Workflow (Coming Soon)",
      desc: "End-to-end workflow automation for repetitive business ops.",
      features: [
        "Human-in-the-loop approvals",
        "SLA tracking and notifications",
        "Integrations: Slack, Zapier, Email",
      ],
      stack: "Next.js • Node.js • Temporal.io",
      url: "https://automation-workflow.dummy-url.com",
    },
  ];

  return (
    <section id="projects" className="text-white py-20 px-6">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Projects</h2>
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {projects.map((p) => (
          <div
            key={p.name}
            className="p-6 rounded-2xl backdrop-blur-md bg-white/10 border border-white/10 shadow-lg hover:bg-white/15 transition"
          >
            <h3 className="text-xl md:text-2xl font-semibold">{p.name}</h3>
            <p className="mt-2 text-gray-300">{p.desc}</p>
            <ul className="mt-3 list-disc list-inside text-sm text-gray-400 space-y-1">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-gray-400">{p.stack}</p>
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-5 px-5 py-2.5 bg-white text-black rounded-lg font-medium shadow hover:shadow-md"
            >
              Try Live Demo →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
