export interface ProjectCaseStudy {
  id: string;
  tag: string;
  title: string;
  tagline: string;
  overview: string;
  problem: string;
  solution: string[];
  stack: string[];
  highlights: { label: string; value: string }[];
  githubUrl: string;
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "aegisds",
    tag: "Flagship Platform • Machine Learning & XAI",
    title: "AegisDS",
    tagline: "End-to-end automated data science, model explainability, and executive reporting.",
    overview:
      "Data teams spend up to 70% of their time cleaning raw CSVs, testing baseline models manually, and formatting slides for decision-makers. AegisDS brings dataset hygiene, visual exploratory analysis, task-aware ML training, and one-click PDF reporting into one unified workspace.",
    problem:
      "Disconnected Jupyter notebooks make it hard for non-technical stakeholders to trust model predictions or audit how missing values and outliers were handled.",
    solution: [
      "Automated CSV profiling that flags missing values, skewed distributions, and outliers with one-click cleaning actions.",
      "Interactive exploratory analysis where users pick target features and inspect correlations without writing boilerplate plotting code.",
      "Automatic detection of regression vs. classification tasks, benchmarking models and surfacing clear feature-importance explanations.",
      "Built-in AI Co-Analyst and clean PDF export so teams leave with an executive-ready report.",
    ],
    stack: ["Python", "Scikit-Learn", "React", "TypeScript", "FastAPI", "Explainable AI"],
    highlights: [
      { label: "Workspace", value: "Client & Admin Portals" },
      { label: "Core Engine", value: "Auto-EDA + XAI" },
      { label: "Deliverable", value: "Instant PDF Reports" },
    ],
    githubUrl: "https://github.com/fiza-ai-official",
  },
  {
    id: "localtutor",
    tag: "Offline RAG & Multimodal AI",
    title: "LocalTutor",
    tagline: "Zero-internet personal study station powered by local RAG and OCR pipelines.",
    overview:
      "Built for environments where cloud APIs are expensive, slow, or restricted. LocalTutor indexes textbooks, lecture PDFs, and scanned notes entirely offline, letting students ask grounded questions and generate practice quizzes with zero internet connection.",
    problem:
      "Standard cloud chatbots require constant connectivity and frequently hallucinate outside the actual syllabus material.",
    solution: [
      "Local document ingestion pipeline combining OCR for scanned textbook pages with semantic chunking.",
      "On-device vector search paired with quantized local language models so answers stay strictly grounded in uploaded material.",
      "Automated quiz generation and topic mastery tracking stored locally on the user's machine.",
    ],
    stack: ["Python", "Local LLMs", "RAG Architecture", "Vector Search", "OCR"],
    highlights: [
      { label: "Connectivity", value: "100% Air-Gapped" },
      { label: "Retrieval", value: "Local Vector Index" },
      { label: "Privacy", value: "Zero Cloud Uploads" },
    ],
    githubUrl: "https://github.com/fiza-ai-official",
  },
  {
    id: "digihust-ops",
    tag: "Multi-Model Enterprise Automation",
    title: "DigiHust AI Operations Suite",
    tagline: "Connecting Claude, OpenAI, and Perplexity AI across agency workflows.",
    overview:
      "At DigiHust, I lead the AI Automation architecture—replacing repetitive manual operations across client acquisition, prospect research, credential issuance, and project revenue tracking with connected multi-model pipelines.",
    problem:
      "Manual lead qualification, high outbound email bounce rates, and spreadsheet-heavy payout tracking slowed down daily agency execution.",
    solution: [
      "Pre-call prospect enrichment pipeline using Perplexity AI for live web research and Claude for structured lead qualification.",
      "Automated email verification and list hygiene workflows to cut bounce rates before outreach.",
      "Automated document generation for official offer letters and credentials, plus evidence-based revenue split calculations.",
    ],
    stack: ["Claude API", "OpenAI API", "Perplexity AI", "Python", "n8n"],
    highlights: [
      { label: "Role", value: "Senior AI Engineer" },
      { label: "Models", value: "Claude + GPT + Perplexity" },
      { label: "Scope", value: "End-to-End Ops" },
    ],
    githubUrl: "https://github.com/fiza-ai-official",
  },
  {
    id: "evidencetrail",
    tag: "Workflow Governance & Verification",
    title: "EvidenceTrail AI",
    tagline: "Structured milestone auditing and deliverable verification for distributed teams.",
    overview:
      "A TypeScript-driven verification layer built to track project deliverables, validate completion proof, and maintain clear accountability across engineering and design teams.",
    problem:
      "Remote teams often lose track of deliverable versions and approval timestamps across scattered chat threads.",
    solution: [
      "Centralized artifact intake that logs timestamps, contributor ownership, and status transitions.",
      "Clean API integration ready to plug directly into automated invoicing and payout rules.",
    ],
    stack: ["TypeScript", "Node.js", "REST API", "Automated Audits"],
    highlights: [
      { label: "Language", value: "TypeScript" },
      { label: "Focus", value: "Audit & Verification" },
      { label: "Status", value: "Active Repository" },
    ],
    githubUrl: "https://github.com/fiza-ai-official/evidencetrail-ai",
  },
];

export const CAPABILITIES = [
  {
    title: "RAG & Generative AI Systems",
    description:
      "Designing retrieval pipelines that ground LLM responses in private documents—combining hybrid search, smart chunking, and strict citation checks.",
    tools: ["RAG Pipelines", "Claude", "OpenAI", "Gemini", "Perplexity AI", "Local LLMs"],
  },
  {
    title: "Machine Learning & Data Science",
    description:
      "Building practical predictive models, automated data-cleaning workflows, and explainable ML dashboards that teams can actually interpret.",
    tools: ["Python", "Scikit-Learn", "Pandas", "PySpark", "Computer Vision", "XAI"],
  },
  {
    title: "Full-Stack Product & Automation",
    description:
      "Taking AI models out of notebooks and shipping them inside responsive web apps, APIs, and automated business pipelines.",
    tools: ["Next.js", "React", "TypeScript", "FastAPI", "Node.js", "n8n"],
  },
];
