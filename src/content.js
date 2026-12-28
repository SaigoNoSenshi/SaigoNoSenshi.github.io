// All portfolio text lives here. Everything in this file is public: no private repo names, client data or internal figures.

export const profile = {
  name: "John Paul Betis",
  short: "JP",
  title: "Manager of AI and Data Architecture",
  location: "Philippines (UTC+8), working US hours",
  pitch:
    "I build AI assistants, automations and web apps that teams use every day, and I keep them running after launch.",
  summary:
    "10+ years across cloud support, analytics and data architecture. Today I lead the Business Intelligence team at a US real estate investment firm: the data warehouse, the pipelines into it, and the AI agents and apps built on top of it.",
  links: {
    github: "https://github.com/SaigoNoSenshi",
    linkedin: "https://linkedin.com/in/johnpaulbetis",
    credentials: "https://credential.net/jpbetis29/wallet",
    email: "jpaulbetis@gmail.com",
  },
};

export const stats = [
  { value: "26", label: "live business apps built and maintained" },
  { value: "90%", label: "less manual data work after joining 10+ sources in one warehouse" },
  { value: "75%", label: "faster reporting" },
  { value: "95%+", label: "data accuracy from automated checks" },
];

export const howIWork = [
  {
    title: "AI as an engineering team",
    body: "I run builds the way a small team would: one model investigates, writes the spec and reviews; others build in parallel; an independent reviewer tries to break every change before it ships.",
  },
  {
    title: "Numbers you can trace",
    body: "Every figure an app or agent shows comes from the warehouse and can be traced back to its source rows. If the data is incomplete, the screen says so instead of guessing.",
  },
  {
    title: "Security is the first requirement",
    body: "Secrets live in environment variables, access is checked on the server, and anything that can fail closes the door rather than opening it.",
  },
  {
    title: "Ship, then sharpen",
    body: "I get a working version in front of real users fast, then iterate on what they actually do with it. Every feature gets a real screen, not just an endpoint.",
  },
];

export const experience = [
  {
    role: "Manager of AI and Data Architecture",
    org: "Spartan Investment Group LLC",
    orgNote: "US real estate investment firm, about 300 employees",
    period: "Feb 2025 to Present",
    points: [
      "Lead the Business Intelligence team: data pipelines, integration, automation, AI agents and agentic apps across the company.",
      "Led AI platform strategy for about 300 staff and cut software subscription costs 48% by consolidating tools.",
      "Integrated 10+ sources (CRM, ERP, property management, ad platforms) into BigQuery, cutting manual data work 90% and speeding up reporting 75%.",
      "Raised data accuracy to 95%+ with validation pipelines that catch discrepancies before they reach a report.",
      "Shipped production apps with React, Firebase, FastAPI and BigQuery using Claude Code, from a company-wide AI assistant to field operations and marketing intelligence suites.",
      "Built agentic systems on Claude and OpenAI for loan analysis, campaign generation, investor-relations data extraction, transcription and an enterprise knowledge base.",
    ],
  },
  {
    role: "Associate Data Architect Analyst",
    org: "WebFX Inc.",
    orgNote: "Full-service digital marketing agency",
    period: "May 2023 to Dec 2024",
    points: [
      "Raised GA4/GTM/Google Ads data accuracy from 85% to 95% through audits and tag fixes across client accounts.",
      "Configured the MarketingCloudFX platform to drive data-driven client growth.",
      "Automated client data workflows with Excel, Power Query and Python.",
    ],
  },
  {
    role: "Digital Marketing Consultant, Google Analytics",
    org: "Google Operations Center",
    period: "May 2021 to May 2023",
    points: [
      "Advanced support for GA4 360, Google Ads, BigQuery, GMP, Search Ads 360 and Looker Studio.",
      "Configured GTM tags including Consent Mode, e-commerce tracking and server-side tagging.",
    ],
  },
  {
    role: "Cloud Support Engineer / SME, GCP",
    org: "TELUS International Philippines",
    period: "Sep 2017 to May 2021",
    points: [
      "Grew from GCP subject-matter expert to cloud customer support for App Engine, GKE and Cloud services.",
    ],
  },
  {
    role: "Technical Support Representative",
    org: "Convergys",
    period: "Jul 2015 to Aug 2017",
    points: ["Technical support for AT&T U-verse: troubleshooting, configuration and escalations."],
  },
];

// kind: "work" = built for an employer (code stays private). "personal" = my own. repo is only set when it is public.
export const projects = [
  { kind: "work", name: "Leo", featured: true,
    summary: "Company-wide AI assistant in chat and voice: answers from the data warehouse, email, calendar, Teams and documents, with per-user access control on every source.",
    stack: ["FastAPI", "React", "Postgres + pgvector", "Microsoft Graph", "OpenRouter"] },
  { kind: "work", name: "Marketing Intelligence Command Center", featured: true,
    summary: "Marketing analytics suite with Google Ads, GA4, GTM, Search Console and Meta connectors, warehouse views per location, and an AI analyst that refuses to answer when the data isn't there.",
    stack: ["FastAPI", "React", "BigQuery", "Cloud Run"] },
  { kind: "work", name: "AI Learning Academy", featured: true,
    summary: "Gamified AI training platform for staff: courses, XP economy, seasons, leaderboards and an AI-graded practice playground.",
    stack: ["React", "Firebase Functions", "Firestore"] },
  { kind: "work", name: "Atlas",
    summary: "Retrieval-augmented knowledge assistant over thousands of company documents, synced from SharePoint.",
    stack: ["FastAPI", "Postgres + pgvector", "OpenRouter"] },
  { kind: "work", name: "IT Helpdesk Portal", featured: true,
    summary: "IT ticket portal synced with an Azure DevOps board, with Teams chat updates, email notices and AI triage.",
    stack: ["FastAPI", "React", "Azure DevOps", "Microsoft Graph"] },
  { kind: "work", name: "Drawing Revision Diff", featured: true,
    summary: "Compares two revisions of an architectural drawing, lists every change and exports to PDF, Excel, CSV, image or a written summary.",
    stack: ["Claude API", "Python", "JavaScript"] },
  { kind: "work", name: "Investor Update Studio",
    summary: "Generates per-asset investor update reports from templates and data, with an approval step that hands off to automation.",
    stack: ["Python", "LLM"] },
  { kind: "work", name: "Project Command Center",
    summary: "Live catalog of every internal app: GitHub sync, automatic onboarding of new repos, site health checks and AI write-ups.",
    stack: ["React", "Firebase", "GitHub API"] },
  { kind: "work", name: "AI Usage Dashboard",
    summary: "Tracks AI spend across providers and projects so every dollar is attributed.",
    stack: ["React", "Python"] },
  { kind: "work", name: "Project Request Portal",
    summary: "Intake forms for data and BI requests with routing, notifications and a review board.",
    stack: ["React", "Firebase", "Microsoft Graph"] },
  { kind: "work", name: "Construction Lifecycle Agent",
    summary: "Agent that follows a construction project from preconstruction to closeout.",
    stack: ["Python", "LLM"] },
  { kind: "work", name: "FieldLog",
    summary: "Offline-first field logging app for site teams.",
    stack: ["React", "PWA"] },
  { kind: "work", name: "Meeting Transcriber",
    summary: "Turns meeting video and audio into transcripts and notes.",
    stack: ["Python", "Whisper"] },
  { kind: "work", name: "Deal Radar",
    summary: "Watches real estate deal sources and surfaces the ones that fit.",
    stack: ["Python", "React"] },
  { kind: "work", name: "Marketing Attribution Dashboard",
    summary: "Ad-to-lead attribution dashboard on warehouse data.",
    stack: ["React", "BigQuery"] },
  { kind: "work", name: "AI Agent Legion",
    summary: "Collection of AI agents and MCP tools, including a warehouse query server.",
    stack: ["Python", "MCP"] },

  { kind: "personal", name: "PJ's Diamond World", repo: "pjs-diamond-world", featured: true,
    live: "https://saigonosenshi.github.io/pjs-diamond-world/",
    summary: "A learning world for kids from Grade 1 to Grade 6: six learning islands, a daily quest, stickers and hundreds of quizzes, built as a tablet app.",
    stack: ["TypeScript", "React", "PWA"] },
  { kind: "personal", name: "Doodle Kingdom", repo: "doodle-kingdom",
    live: "https://saigonosenshi.github.io/doodle-kingdom/",
    summary: "Coloring, drawing, tracing and music app for kids: photo-to-coloring-page, procedurally generated pages, bilingual English/Filipino, works offline.",
    stack: ["HTML", "JavaScript", "PWA"] },
  { kind: "personal", name: "Pivren OS",
    summary: "Technical specification for a lead-capture marketing site: multi-step qualification form, bot protection, PostgreSQL lead store, email and a signed webhook.",
    stack: ["React"] },
  { kind: "personal", name: "Bloom",
    summary: "Personal efficiency app.",
    stack: ["JavaScript"] },
  { kind: "personal", name: "Strafe",
    summary: "AI code reviewer.",
    stack: ["Python", "LLM"] },
];

export const skills = {
  "AI & LLMs": ["Claude (API, Code)", "OpenAI", "Gemini / Vertex AI", "DeepSeek", "Grok", "OpenRouter"],
  "Agents & automation": ["Multi-agent orchestration", "RAG", "MCP servers", "Prompt engineering"],
  "Apps": ["React", "Vite", "Tailwind", "shadcn/ui", "Python", "FastAPI", "Node.js", "Firebase"],
  "Cloud & data": ["GCP", "BigQuery", "Vertex AI", "Azure", "AWS S3", "dbt", "Airflow", "Fivetran", "Hevo", "Skyvia"],
  "Analytics": ["GA4", "GTM", "Google Ads", "Looker Studio", "Power BI", "Streamlit"],
  "Platforms": ["Salesforce", "NetSuite", "HubSpot", "Microsoft 365", "SharePoint", "Copilot Studio"],
};

export const certifications = [
  { name: "Google Cloud Professional Data Engineer", issuer: "Google Cloud" },
  { name: "Google Cloud Professional Machine Learning Engineer", issuer: "Google Cloud" },
  { name: "Building Agentic RAG with Claude (MCP & Tool Use)", issuer: "Anthropic" },
  { name: "Building with Claude: AI Agents & Tool Use", issuer: "Anthropic" },
  { name: "Claude Code Fundamentals", issuer: "Anthropic" },
  { name: "Generative AI with Large Language Models", issuer: "DeepLearning.AI" },
  { name: "Power BI Data Analyst Associate", issuer: "Microsoft" },
  { name: "Google Analytics 4", issuer: "Google Skillshop" },
  { name: "Google Ads Search", issuer: "Google" },
];

export const education = { degree: "BS Information Technology", school: "Bicol University", period: "2011 to 2015", note: "Best Thesis Paper Award" };
