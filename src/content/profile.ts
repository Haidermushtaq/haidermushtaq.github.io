/**
 * ─────────────────────────────────────────────────────────────
 *  PROFILE — the single source of truth for the whole site.
 *  Edit this file only; every section reads from it.
 * ─────────────────────────────────────────────────────────────
 */

export type LinkKey = "email" | "github" | "linkedin" | "fiverr" | "resume";

export interface Project {
  id: string;
  title: string;
  /** one-line hook shown in the index row */
  tagline: string;
  year: string;
  context: string; // e.g. "Hackathon", "Internship", "Coursework"
  problem: string;
  approach: string;
  features: string[];
  stack: string[];
  /** short labels, rendered as a data-flow diagram (keep each ≤ 16 chars) */
  pipeline: string[];
  /** optional headline metric */
  result?: { label: string; value: string };
  credit?: string;
  github?: string;
  demo?: string;
}

export type Cluster =
  | "agents"
  | "llms"
  | "retrieval"
  | "vision"
  | "languages"
  | "product";

export interface Tech {
  name: string;
  cluster: Cluster;
  /** what you actually do with it, in your words */
  use: string;
}

export interface LogEntry {
  topic: string;
  status: "exploring" | "building" | "studying";
  note: string;
}

export const profile = {
  name: "Haider Mushtaq",
  initials: "HM",
  title: "AI Developer, agentic systems",
  location: "Pakistan",
  availability: "Open to AI roles & remote work",
  /** Your deployed URL (used for SEO / sitemap). Leave "" until you deploy. */
  siteUrl: "https://haidermushtaq.github.io",

  /**
   * Hero sentence, written as tokens. "|" marks a token boundary,
   * a leading space belongs to the token (like a real BPE tokenizer).
   */
  headline: "I| build| agents| that| ret|rieve|,| reason|,| act|,| and| re|cover|.",

  intro:
    "Final-year AI student building multi-agent systems with LangGraph, LangChain and MCP, and the guard rails that keep them from looping, stalling or failing silently.",

  currently: [
    "TraceRepair: final year project",
    "BS Artificial Intelligence, 7th semester",
    "Google AI Professional Certificate",
  ],

  /** "/portrait.jpg" in /public — or null to render the typographic plate */
  photo: "/portrait.webp" as string | null,

  education: {
    degree: "BS Artificial Intelligence",
    school: "COMSATS University Islamabad, Wah Campus",
    detail: "2023–2027 (expected) · 7th semester",
    coursework:
      "Machine Learning, Deep Learning, Artificial Intelligence, Computer Vision, Agent-Based Modelling, DSA, Design & Analysis of Algorithms, HCI",
  },

  about: {
    lead: "I build AI systems that do more than answer. They plan, retrieve evidence, call tools, check each other's work and act.",
    paragraphs: [
      "I'm a final-year Artificial Intelligence student at COMSATS University Islamabad (Wah Campus), and most of what I build sits where language models meet real workflows: multi-agent orchestration with LangGraph and CrewAI, retrieval pipelines with hybrid BM25 + embedding search, and MCP servers that give agents typed access to tools and data.",
      "My final year project, TraceRepair, starts from an uncomfortable fact: multi-agent systems get stuck in reasoning loops, tool retry loops and deadlocks, and quietly burn tokens. TraceRepair watches the run, rolls back to the last checkpoint that made progress, applies a fix and resumes, so the system keeps going.",
      "I came to agents through the fundamentals: training and benchmarking CNNs, writing OpenCV pipelines by hand, measuring how a single image filter can move accuracy by twenty points. That habit stuck: I'd rather understand why a system behaves the way it does than wire an API and hope.",
      "Outside coursework I freelance, doing Shopify development and automation for clients in the US and UK. That keeps me honest about shipping things that real people use.",
    ],
    principles: [
      "Understand the mechanism before reaching for the abstraction.",
      "Evidence before eloquence: retrieve, then generate.",
      "Agents need auditors. Measure every step, then let the system repair itself.",
    ],
    keywords: [
      "Agentic AI",
      "Multi-agent systems",
      "RAG",
      "LangGraph",
      "MCP",
      "Computer vision",
    ],
  },

  links: {
    email: "haidermushtaq87@gmail.com",
    github: "https://github.com/Haidermushtaq",
    linkedin: "https://www.linkedin.com/in/haider-mushtaq-9b047b2b8",
    fiverr: "https://www.fiverr.com/watercolorworld",
    /** "/resume.pdf" in /public — leave "" to hide */
    resume: "/resume.pdf",
  } satisfies Record<LinkKey, string>,

  projects: [
    {
      id: "tracerepair",
      title: "TraceRepair",
      tagline: "A self-healing guard for multi-agent LLM systems",
      year: "2026",
      context: "Final Year Project · in progress",
      problem:
        "Multi-agent LLM systems get stuck in reasoning loops, tool retry loops and deadlocks between agents. They either fail or keep burning tokens without making progress.",
      approach:
        "A guard layer around multi-agent LangGraph systems. It records every step of the run and checks it for loops, tool retry loops and deadlocks. When it finds one, it rolls the run back to the last checkpoint that made progress, applies a fix, and resumes, so the run continues instead of failing. A small ML stuck-detector trained on our own agent traces is planned next.",
      features: [
        "Records every step of a LangGraph run",
        "Detects loops, tool retry loops and deadlocks",
        "Rolls back to the last checkpoint that made progress, applies a fix, resumes",
        "Planned: ML stuck-detector trained on our own agent traces",
      ],
      stack: ["LangGraph", "Python", "Checkpointing", "ML classifier"],
      pipeline: ["Agent run", "Trace monitor", "Stuck detector", "Rollback", "Apply fix", "Resume run"],
      credit: "With Haider Zahoor · supervised by Dr. Khalid Iqbal Khattak · 2026–2027",
    },
    {
      id: "axiom",
      title: "AXIOM",
      tagline: "Three agents propose, a Governor decides, an Auditor scores",
      year: "2026",
      context: "lablab.ai AI Agent Olympics · Milan AI Week",
      problem:
        "Multi-agent systems drift: one weak agent quietly degrades every decision downstream, and nobody notices until the output is wrong.",
      approach:
        "Five agents on Gemini 2.5 Flash, run as a LangGraph pipeline. Three of them (Sales, Finance, Operations) each propose an action. A Governor weighs the proposals against a company constitution and makes a binding decision. An Auditor scores the three proposing agents 0–100. Any agent below 60 can have its system prompt rewritten, and later runs use the new prompt. The UI shows them as Revenue, Risk, Execute, AXIOM Core and Sentinel.",
      features: [
        "Governor picks between the Sales, Finance and Operations proposals, or a hybrid",
        "Auditor scores each proposing agent 0–100 per decision",
        "System-prompt rewrite for agents below 60, with every version saved",
        "Was deployed on Vultr behind Nginx + systemd (demo now offline)",
      ],
      stack: ["LangGraph", "Gemini 2.5 Flash", "FastAPI", "React", "Vultr", "Nginx", "systemd"],
      pipeline: ["Scenario", "Sales", "Finance", "Operations", "Governor", "Auditor", "Prompt rewrite"],
      result: { label: "rewrite threshold", value: "< 60 / 100" },
      credit: "Built with teammate Amman Khan · May 2026",
      github: "https://github.com/Haidermushtaq/axiom",
    },
    {
      id: "connoisseur-companion",
      title: "Connoisseur Companion",
      tagline: "A local-LLM agent that recommends restaurants through MCP tools",
      year: "2026",
      context: "Capstone · IBM RAG and Agentic AI Professional Certificate",
      problem:
        "A chatbot that recommends restaurants from memory will make places up. It has to look things up in real data, and show which lookups it made.",
      approach:
        "A FastMCP server exposes California restaurant data as one resource and three tools: restaurant info, search by vibe, and reviews. A Gradio chat app runs a ReAct loop: it discovers the tools over MCP, binds them to the LLM with LangChain, then alternates between model and tool calls until it can answer. It runs fully local on Ollama Qwen 2.5 7B, or on watsonx Granite when a key is set. Built lab by lab, from structured extraction and multimodal RAG to multi-agent workflows.",
      features: [
        "FastMCP server with 1 resource and 3 tools",
        "ReAct agent loop that shows each tool call in the chat",
        "MCP client with roots and sampling callbacks",
        "Multimodal RAG labs: ChromaDB with MiniLM + CLIP and score fusion",
      ],
      stack: ["FastMCP", "MCP", "LangChain", "Ollama", "watsonx", "Gradio", "ChromaDB", "Python"],
      pipeline: ["User question", "LLM (ReAct)", "Tool call", "MCP server", "Tool result", "Answer"],
      result: { label: "capstone score", value: "60 / 60" },
      credit: "IBM RAG and Agentic AI Professional Certificate · Coursera",
      github: "https://github.com/Haidermushtaq/connoisseur-companion",
    },
    {
      id: "irrigation",
      title: "Vision-Guided Irrigation",
      tagline: "Computer vision feeding agent-based irrigation decisions",
      year: "2026",
      context: "Coursework · Computer Vision × Agent-Based Modelling",
      problem:
        "Fixed or random irrigation wastes water and still leaves stressed patches, because it never looks at the plants.",
      approach:
        "An OpenCV pipeline scores leaf stress 0–100 from PlantVillage images using blur, HSV analysis, edges, morphology and lesion detection. Those scores drive irrigation agents in a NetLogo farm simulation, combined with a simulated soil-moisture sensor, and overwatering is penalised.",
      features: [
        "Hand-built leaf-stress scoring (blur, HSV, edges, morphology, lesions)",
        "Smart vs random irrigation agents in NetLogo",
        "Simulated soil-moisture sensor fused with visual stress",
        "Overwatering penalty in the reward model",
      ],
      stack: ["Python", "OpenCV", "NetLogo"],
      pipeline: ["Leaf image", "HSV + edges", "Lesion detect", "Stress 0–100", "Agent policy", "Irrigate"],
      result: { label: "field health, smart vs random", value: "80.4 vs 29.1" },
    },
    {
      id: "skin-lesion",
      title: "Skin Lesion Classification",
      tagline: "Benchmarking eight transfer-learning CNNs, and what filters do to them",
      year: "2026",
      context: "Computer Vision labs",
      problem:
        "Which pretrained architecture actually transfers best to 9-class skin cancer images, and how fragile is it to preprocessing?",
      approach:
        "Benchmarked 8 transfer-learning CNNs (AlexNet, VGG, ResNet, DenseNet, EfficientNet families) on ISIC 9-class data, then studied how Gaussian, median, sharpening and Sobel filters on HAM10000 change accuracy. Added Canny-based lesion boundary detection and CNN feature visualisation.",
      features: [
        "Top three: ResNet50, DenseNet121, ResNet101",
        "Sobel preprocessing dropped accuracy by ~20–24 points",
        "Canny lesion-boundary detection",
        "Feature-map visualisation of learned filters",
      ],
      stack: ["PyTorch", "OpenCV", "Google Colab", "ResNet", "DenseNet", "EfficientNet"],
      pipeline: ["ISIC / HAM10000", "Filter study", "8 CNNs", "Fine-tune", "Evaluate", "Visualise"],
      result: { label: "accuracy lost to Sobel", value: "−20 to −24 pts" },
      github: "https://github.com/Haidermushtaq/Computer-Vision-",
    },
    {
      id: "taskly",
      title: "Taskly",
      tagline: "Team task manager with realtime chat and role-based access",
      year: "2026",
      context: "Internship at SAUFIK · v1.0.0 released",
      problem:
        "Small teams need shared tasks, roles and chat in one place, with access rules enforced by the database, not the client.",
      approach:
        "Flutter app on Supabase. I designed the Postgres schema with Row Level Security policies, a security-definer role check, and a signup trigger that creates user profiles automatically; Supabase Realtime drives live notifications and team chat.",
      features: [
        "Teams with join codes and per-team admin/member roles",
        "Priorities, due dates and overdue highlighting",
        "Realtime notifications and team chat",
        "Admin summary dashboard, OTP password reset over custom SMTP",
      ],
      stack: ["Flutter", "Dart", "Supabase", "Postgres RLS", "Realtime"],
      pipeline: ["Flutter UI", "Supabase Auth", "RLS policies", "Postgres", "Realtime", "Notifications"],
      credit: "App development internship at SAUFIK, Jul–Aug 2026 · v1.0.0 with APK on GitHub",
      github: "https://github.com/Haidermushtaq/taskly",
    },
    {
      id: "shopify-images",
      title: "Bulk Cover Automation",
      tagline: "Replacing 1,370+ product images for a US bookstore",
      year: "2025",
      context: "Freelance · Reigning Pages",
      problem:
        "A bookstore catalogue full of low-resolution covers, too large to fix by hand.",
      approach:
        "A Python pipeline that looks up each ISBN across Google Books, iTunes, Open Library and ISBNdb, picks the best HD cover, and pushes it through batched GraphQL productCreateMedia mutations on the Shopify Admin API.",
      features: [
        "Four-source cover lookup with fallbacks",
        "Batched GraphQL Admin API mutations",
        "1,370+ products updated",
        "Plus theme work, CSS overrides and the switch to UK editions",
      ],
      stack: ["Python", "Shopify GraphQL", "REST APIs"],
      pipeline: ["ISBN list", "4 cover APIs", "Pick best HD", "Batch", "productCreateMedia"],
      result: { label: "products updated", value: "1,370+" },
    },
    {
      id: "splivy",
      title: "Splivy",
      tagline: "Group expense splitter with realtime shared balances",
      year: "2026",
      context: "Coursework · HCI",
      problem: "Splitting shared expenses with friends, including people who don't have the app.",
      approach:
        "Flutter + Supabase app with groups, custom splits that include guests, realtime shared expenses and payment reminders. Designed first as a Figma prototype for an HCI course.",
      features: [
        "Groups and custom splits with guests",
        "Realtime shared expenses",
        "Payment reminders",
        "Dark and light mode",
      ],
      stack: ["Flutter", "Supabase", "Figma"],
      pipeline: ["Figma", "Flutter", "Supabase", "Realtime"],
      github: "https://github.com/Haidermushtaq/splivy",
    },
    {
      id: "ridepool",
      title: "RidePool",
      tagline: "Dynamic ride-pooling optimisation with a live algorithm visualiser",
      year: "2026",
      context: "Coursework · Design & Analysis of Algorithms",
      problem: "Matching riders into shared trips and ordering the stops so every pool takes the shortest route.",
      approach:
        "A full-stack app combining Dijkstra's shortest paths, greedy pool matching and a bitmask dynamic-programming route optimiser, with a visualiser that shows each algorithm at work.",
      features: [
        "Dijkstra's shortest path on the road graph",
        "Greedy rider-to-pool matching",
        "Bitmask DP route optimiser",
        "Algorithm visualiser and role-based access control",
      ],
      stack: ["React", "TypeScript", "FastAPI", "Supabase"],
      pipeline: ["Ride requests", "Dijkstra", "Greedy match", "Bitmask DP", "Route"],
      github: "https://github.com/Haidermushtaq/ridepool",
    },
  ] satisfies Project[],

  stack: [
    // agents & orchestration
    { name: "LangGraph", cluster: "agents", use: "Stateful multi-agent graphs. AXIOM runs on it and TraceRepair guards it." },
    { name: "LangChain", cluster: "agents", use: "Chains, retrievers and tool wrappers for RAG apps." },
    { name: "CrewAI", cluster: "agents", use: "Role-based agent crews." },
    { name: "MCP", cluster: "agents", use: "Building MCP servers with the Python SDK to expose tools to agents." },
    { name: "A2A", cluster: "agents", use: "Agent-to-agent protocol for cross-agent communication." },
    { name: "Google ADK", cluster: "agents", use: "Google's Agent Development Kit." },
    { name: "n8n", cluster: "agents", use: "Workflow automation with LLM steps." },
    // llms
    { name: "Claude API", cluster: "llms", use: "Tool use, prompt caching, structured outputs, streaming, extended thinking." },
    { name: "Gemini", cluster: "llms", use: "Gemini 2.5 Flash powers AXIOM's agents." },
    { name: "Ollama", cluster: "llms", use: "Running Qwen 2.5 and GLM-4 locally." },
    // retrieval
    { name: "RAG", cluster: "retrieval", use: "Chunking strategies, embeddings, grounded generation." },
    { name: "BM25 hybrid", cluster: "retrieval", use: "Keyword + vector hybrid search." },
    { name: "Pinecone", cluster: "retrieval", use: "Managed vector database." },
    // vision & dl
    { name: "PyTorch", cluster: "vision", use: "Fine-tuning and evaluating CNNs." },
    { name: "TensorFlow", cluster: "vision", use: "Transfer-learning experiments." },
    { name: "OpenCV", cluster: "vision", use: "Filtering, edge detection, morphology, lesion detection." },
    { name: "Transfer learning", cluster: "vision", use: "ResNet, DenseNet, VGG, EfficientNet." },
    // languages
    { name: "Python", cluster: "languages", use: "Primary language for everything AI." },
    { name: "C++", cluster: "languages", use: "Algorithms and coursework." },
    { name: "SQL", cluster: "languages", use: "Postgres schemas, RLS policies, functions." },
    { name: "Dart", cluster: "languages", use: "Flutter apps." },
    // product & infra
    { name: "FastAPI", cluster: "product", use: "Python backends for AXIOM and RidePool." },
    { name: "Supabase", cluster: "product", use: "Postgres, RLS, Realtime and Auth." },
    { name: "Flutter", cluster: "product", use: "Cross-platform apps (foundational)." },
    { name: "Shopify API", cluster: "product", use: "Themes and the GraphQL Admin API." },
    { name: "Vultr · Nginx", cluster: "product", use: "Deploying services with Nginx and systemd." },
    { name: "NetLogo", cluster: "product", use: "Agent-based modelling and simulation." },
    { name: "Git", cluster: "product", use: "Version control, every project." },
    { name: "Claude Code", cluster: "product", use: "Agentic coding in the terminal." },
  ] satisfies Tech[],

  experience: [
    {
      role: "Freelance Shopify developer & social media manager",
      org: "Reigning Pages (US bookstore) · Firefly Aesthetics (UK clinic) · remote",
      period: "2025 to now",
      note: "Cover-automation pipeline for 1,370+ products, theme and CSS work, catalogue changes including the switch to UK editions; website build and social media for Firefly. Shopify builds and logo design on Fiverr.",
    },
    {
      role: "App development intern",
      org: "SAUFIK, Islamabad · hybrid",
      period: "Jul–Aug 2026",
      note: "Built and released Taskly v1.0.0: Flutter + Supabase with RLS, Realtime chat and OTP reset.",
    },
  ],

  certifications: [
    { name: "IBM RAG and Agentic AI Professional Certificate", issuer: "IBM · Coursera", done: true },
    { name: "AI Agents in LangGraph", issuer: "DeepLearning.AI", done: true },
    { name: "5-Day AI Agents Intensive", issuer: "Google & Kaggle", done: true },
    { name: "SEO Fundamentals", issuer: "UC Davis · Coursera", done: true },
    { name: "Google AI Professional Certificate", issuer: "Google · Coursera", done: false },
  ],

  /** What you're exploring right now — edit freely */
  learning: [
    { topic: "MCP servers", status: "building", note: "Typed tools and resources for agents with the Python SDK." },
    { topic: "Agent-to-agent protocols", status: "exploring", note: "A2A and how independent agents negotiate tasks." },
    { topic: "Self-healing agents", status: "building", note: "Stuck-state detection, checkpoint rollback and repair in TraceRepair." },
    { topic: "Local LLMs", status: "exploring", note: "Qwen 2.5 and GLM-4 on Ollama, and what fits on a laptop." },
    { topic: "Hybrid retrieval", status: "studying", note: "BM25 + dense retrieval, chunking and evaluation." },
    { topic: "Multimodal models", status: "studying", note: "Where vision encoders meet language models." },
  ] satisfies LogEntry[],
};

export type Profile = typeof profile;
