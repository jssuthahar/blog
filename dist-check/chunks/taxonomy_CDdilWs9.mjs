const TOPIC_HUE = 250;
const TOPIC_GROUPS = [
  {
    slug: "programming",
    emoji: "💻",
    label: "Programming",
    description: "Languages and the runtimes behind them — .NET, C#, and Python.",
    hue: TOPIC_HUE,
    technologies: [".NET", "C#", "Python"]
  },
  {
    slug: "mobile",
    emoji: "📱",
    label: "Mobile",
    description: "Cross-platform and native apps, from .NET MAUI and Flutter to Firebase.",
    hue: TOPIC_HUE,
    technologies: ["Flutter", "Firebase", ".NET MAUI", "Android", "iOS", "Mobile Architecture"]
  },
  {
    slug: "web",
    emoji: "🌐",
    label: "Web",
    description: "The browser and the API behind it — ASP.NET Core Web APIs, REST, and React front-ends.",
    hue: TOPIC_HUE,
    technologies: [
      "ASP.NET Core",
      "Web API",
      "Minimal APIs",
      "REST API",
      "GraphQL",
      "React",
      "TypeScript",
      "Blazor"
    ]
  },
  {
    slug: "azure",
    emoji: "☁️",
    label: "Azure",
    description: "The Azure platform — compute, data, AI, and delivery.",
    hue: TOPIC_HUE,
    technologies: [
      "Azure",
      "Azure AI",
      "Azure OpenAI",
      "Azure AI Foundry",
      "Azure App Services",
      "Azure Functions",
      "Azure Storage",
      "Azure Cosmos DB",
      "Azure SQL",
      "Azure DevOps"
    ]
  },
  {
    slug: "ai",
    emoji: "🤖",
    label: "AI",
    description: "Applied AI — agents, RAG, and the patterns that ship.",
    hue: TOPIC_HUE,
    technologies: [
      "AI Development",
      "AI Agents",
      "Agentic AI",
      "Multi-Agent Systems",
      "MCP (Model Context Protocol)",
      "RAG",
      "LLMs",
      "Prompt Engineering",
      "AI Security",
      "AI Architecture"
    ]
  },
  {
    slug: "copilot",
    emoji: "🧑‍✈️",
    label: "GitHub Copilot",
    description: "GitHub Copilot in real delivery — agent mode, conventions, and productivity.",
    hue: TOPIC_HUE,
    technologies: [
      "GitHub Copilot",
      "Copilot Agent Mode",
      "Copilot Enterprise",
      "AGENT.md",
      "Copilot Extensions",
      "Copilot Chat",
      "Developer Productivity"
    ]
  },
  {
    slug: "architecture",
    emoji: "🏗️",
    label: "Architecture",
    description: "Designing systems that survive growth — from patterns to system design.",
    hue: TOPIC_HUE,
    technologies: [
      "Software Architecture",
      "Enterprise Architecture",
      "Solution Architecture",
      "Clean Architecture",
      "System Design",
      "Design Patterns",
      "Microservices",
      "Event-Driven Architecture"
    ]
  },
  {
    slug: "devops",
    emoji: "⚙️",
    label: "DevOps",
    description: "CI/CD, containers, and infrastructure as code.",
    hue: TOPIC_HUE,
    technologies: [
      "GitHub Actions",
      "CI/CD",
      "Docker",
      "Kubernetes",
      "Infrastructure as Code",
      "Terraform",
      "Monitoring",
      "Observability"
    ]
  },
  {
    slug: "engineering",
    emoji: "🚀",
    label: "Engineering",
    description: "The craft — performance, security, testing, and code quality.",
    hue: TOPIC_HUE,
    technologies: [
      "Software Engineering",
      "Best Practices",
      "Performance",
      "Security",
      "Testing",
      "Code Quality",
      "Developer Productivity"
    ]
  },
  {
    slug: "career",
    emoji: "🎯",
    label: "Career",
    description: "Growth, certifications, leadership, and learning roadmaps.",
    hue: TOPIC_HUE,
    technologies: [
      "Certifications",
      "Career Growth",
      "Technical Leadership",
      "Interview Preparation",
      "Learning Roadmaps",
      "Productivity"
    ]
  }
];
const CATEGORY_SLUGS = [
  "programming",
  "mobile",
  "web",
  "azure",
  "ai",
  "copilot",
  "architecture",
  "devops",
  "engineering",
  "career"
];
const TAGS = [
  ".NET 9",
  ".NET 10",
  "ASP.NET Core",
  "Blazor",
  "MAUI",
  "WPF",
  "WinUI",
  "C# 13",
  "Python",
  "Flutter",
  "Dart",
  "Firebase",
  "Firestore",
  "GitHub Copilot",
  "Copilot Enterprise",
  "Azure OpenAI",
  "Azure AI Foundry",
  "Azure AI Search",
  "Semantic Kernel",
  "Microsoft.Extensions.AI",
  "OpenAI",
  "GPT-5",
  "MCP",
  "RAG",
  "Vector Database",
  "ChromaDB",
  "Pinecone",
  "Azure Cosmos DB",
  "SQL Server",
  "Azure SQL",
  "Docker",
  "Kubernetes",
  "GitHub Actions",
  "Azure DevOps",
  "Terraform",
  "Clean Architecture",
  "CQRS",
  "MediatR",
  "DDD",
  "Microservices",
  "REST API",
  "GraphQL",
  "OAuth",
  "JWT",
  "Performance",
  "Security"
];
const TECH_ENTITIES = {
  "github copilot": {
    name: "GitHub Copilot",
    sameAs: ["https://github.com/features/copilot", "https://en.wikipedia.org/wiki/GitHub_Copilot"]
  },
  "azure ai foundry": {
    // Also marketed as Microsoft Foundry after the rename; one entity either way.
    name: "Azure AI Foundry",
    sameAs: ["https://learn.microsoft.com/en-us/azure/ai-foundry/"]
  },
  "azure openai": {
    name: "Azure OpenAI Service",
    sameAs: ["https://learn.microsoft.com/en-us/azure/ai-services/openai/"]
  },
  azure: {
    name: "Microsoft Azure",
    sameAs: ["https://azure.microsoft.com", "https://en.wikipedia.org/wiki/Microsoft_Azure"]
  },
  flutter: {
    name: "Flutter",
    sameAs: ["https://flutter.dev", "https://en.wikipedia.org/wiki/Flutter_(software)"]
  },
  dart: { name: "Dart", sameAs: ["https://dart.dev"] },
  firebase: {
    name: "Firebase",
    sameAs: ["https://firebase.google.com", "https://en.wikipedia.org/wiki/Firebase"]
  },
  firestore: { name: "Cloud Firestore", sameAs: ["https://firebase.google.com/docs/firestore"] },
  ".net": { name: ".NET", sameAs: ["https://dotnet.microsoft.com", "https://en.wikipedia.org/wiki/.NET"] },
  "asp.net core": { name: "ASP.NET Core", sameAs: ["https://learn.microsoft.com/en-us/aspnet/core/"] },
  "c#": {
    name: "C#",
    sameAs: [
      "https://learn.microsoft.com/en-us/dotnet/csharp/",
      "https://en.wikipedia.org/wiki/C_Sharp_(programming_language)"
    ]
  },
  bicep: {
    name: "Bicep",
    sameAs: ["https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/"]
  },
  mcp: {
    name: "Model Context Protocol",
    sameAs: ["https://modelcontextprotocol.io"]
  },
  "model context protocol": {
    name: "Model Context Protocol",
    sameAs: ["https://modelcontextprotocol.io"]
  },
  codeql: { name: "CodeQL", sameAs: ["https://codeql.github.com"] },
  bloc: { name: "BLoC", sameAs: ["https://bloclibrary.dev"] },
  riverpod: { name: "Riverpod", sameAs: ["https://riverpod.dev"] }
};
function entitiesForTags(tags) {
  const found = /* @__PURE__ */ new Map();
  for (const tag of tags) {
    const t = tag.toLowerCase();
    for (const [key, entity] of Object.entries(TECH_ENTITIES)) {
      if (t === key || t.includes(key)) found.set(entity.name, entity);
    }
  }
  return [...found.values()];
}

export { CATEGORY_SLUGS as C, TOPIC_GROUPS as T, TAGS as a, entitiesForTags as e };
