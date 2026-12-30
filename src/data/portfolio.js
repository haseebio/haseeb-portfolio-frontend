// src/data/portfolio.js
// Single source of truth for real content. Sourced from CV + confirmed live links.
// No invented clients, stats, testimonials, or achievements.

export const profile = {
  name: 'Muhammad Haseeb Ur Rehman',
  handle: 'haseebio',
  role: 'Full-stack Developer',
  roleTagline: 'Full-Stack Developer · MERN Stack · CS Student',
  bio: 'Full Stack + AI Engineer | React.js • Next.js • Node.js • Python | AI-Powered Applications | LLM Integrations | Building Scalable Web Solutions',
  location: 'Lahore, Punjab, Pakistan',
  email: 'haseebur341@gmail.com',
  phone: '0304-4170843',
  siteUrl: 'https://haseebio-portfolio.netlify.app',
  github: 'https://github.com/haseebio',
  linkedin: 'https://www.linkedin.com/in/haseebio',
  facebook: 'https://www.facebook.com/haseebio.dev',
  twitter: 'https://www.twitter.com/haseebio_dev',
  instagram: 'https://www.instagram.com/haseebio.dev',
  threads: 'https://www.threads.net/@haseebio.dev',
  discord: 'haseebio.dev',
  wechat: 'haseeb_codess',
  availableForWork: true,
};

export const heroCopy = {
  eyebrow: 'Full-stack developer / AI enthusiast',
  headline: ['I turn technical problems into', 'working products.'],
  lead: "Self-taught, CS student at University of Punjab, Lahore. I build the full pipeline — interface, logic, data, and increasingly, AI — not just the parts that look good in a screenshot.",
};

export const pipelineStages = [
  {
    key: 'idea',
    num: '01',
    icon: '💡',
    label: 'Idea',
    desc: 'Start with a real problem worth solving, not a technology looking for a use case.',
  },
  {
    key: 'plan',
    num: '02',
    icon: '🧭',
    label: 'Plan',
    desc: "Research what's actually needed and rough out the architecture before writing code.",
  },
  {
    key: 'build',
    num: '03',
    icon: '⚙️',
    label: 'Build',
    desc: 'Interface, logic, data, and the API connecting them — built and wired together.',
  },
  {
    key: 'ai',
    num: '04',
    icon: '✨',
    label: 'AI',
    desc: 'Add AI only where it removes real work, with cost and structure controlled from day one.',
  },
  {
    key: 'product',
    num: '05',
    icon: '🚀',
    label: 'Product',
    desc: 'Shipped, live, and actually used — not a demo that stops after the pitch.',
  },
];

// Merged from CV technical-skills section + existing project stack notes.
// Shared by the /projects and /skills tabs. "all" is a combined view only.
export const categories = [
  { key: 'all', label: 'All' },
  { key: 'fullstack', label: 'Full-Stack Engineering' },
  { key: 'ai', label: 'AI Engineering' },
  { key: 'data', label: 'Data Analytics' },
];

export const capabilities = [
  {
    key: 'frontend',
    category: 'fullstack',
    icon: '🎨',
    title: 'Frontend',
    desc: 'Interfaces that respond fast and stay out of the way. React and Next.js for anything with routing and real state, TypeScript when a project is big enough to need it.',
    tags: [
      'React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Zustand', 'Recharts',
      { name: 'Angular', note: 'A component-based TypeScript framework for large web apps.' },
      { name: 'Redux Toolkit', note: 'Predictable shared state for complex React interfaces.' },
    ],
  },
  {
    key: 'backend',
    category: 'fullstack',
    icon: '⚙️',
    title: 'Backend',
    desc: 'APIs, auth flows, and server-side logic — FastAPI when Python fits better, Express when it doesn\u2019t. Auth is never an afterthought.',
    tags: [
      'Node.js / Express', 'FastAPI (Python)', 'REST APIs', 'JWT + refresh rotation', 'Google OAuth 2.0', 'bcrypt', 'Helmet.js', 'CORS',
      { name: 'Django / Python', note: 'A batteries-included Python framework for building backends.' },
      { name: 'GraphQL', note: 'An API style where the client asks for exactly the data it needs.' },
    ],
  },
  {
    key: 'databases',
    category: 'fullstack',
    icon: '🗄️',
    title: 'Databases',
    desc: 'Picking the database based on the shape of the problem — relational for structured records, document-based for flexible schemas.',
    tags: [
      'MongoDB', 'Mongoose ODM', 'PostgreSQL', 'Redis',
      { name: 'MySQL', note: 'A relational database for structured records.' },
    ],
  },
  {
    key: 'realtime',
    category: 'fullstack',
    icon: '⚡',
    title: 'Real-time',
    desc: 'Live order updates, multi-room chat, anything that needs to feel instant instead of refreshed.',
    tags: [
      'Socket.io', 'BullMQ queues',
      { name: 'WebSockets', note: 'A persistent two-way connection for live updates.' },
    ],
  },
  {
    key: 'infra',
    category: 'fullstack',
    icon: '🚀',
    title: 'Infra',
    desc: 'Getting a project from local machine to something with CI, a live URL, and — usually — zero hosting cost.',
    tags: [
      'Git / GitHub', 'GitHub Actions CI/CD', 'Docker Compose', 'Vercel / Render / Netlify',
      { name: 'AWS Services', note: 'Amazon\u2019s cloud services for hosting and infrastructure.' },
    ],
  },
  {
    key: 'ai',
    category: 'ai',
    icon: '✨',
    title: 'AI / Automation',
    desc: 'Structured AI calls with hard budget caps — never free-text parsing, always a defined schema. Also use AI tooling directly to build faster.',
    tags: [
      'Gemini API integration', 'Claude Code', 'GPT-4o-mini (via n8n)', 'Structured JSON pipelines',
      { name: 'OpenAI API', note: 'OpenAI models called from my own code, alongside Gemini.' },
      { name: 'Autonomous Agents (LangChain)', note: 'Agents that plan steps and call tools to finish a job.' },
      { name: 'Vector Databases (RAG — Pinecone / pgvector)', note: 'Stores embeddings so an assistant can search a business\u2019s own documents.' },
    ],
  },
  {
    key: 'analytics',
    category: 'data',
    icon: '📊',
    title: 'Python & Data',
    desc: 'Python for analysis, forecasting, and visualization when the data calls for it.',
    tags: [
      'Python', 'scikit-learn', 'Matplotlib',
      { name: 'pandas', note: 'A Python library for loading, cleaning and grouping tables of data.' },
      { name: 'NumPy', note: 'A Python library for fast numerical arrays and maths.' },
      { name: 'Seaborn', note: 'A Python library for clear statistical charts, built on Matplotlib.' },
      { name: 'Exploratory Data Analysis (EDA)', note: 'Looking through a dataset with summaries and charts to find patterns before drawing conclusions.' },
      { name: 'Data Analytics', note: 'Turning raw data into answers a business can act on.' },
    ],
  },
];

export const principles = [
  { title: 'Simple interfaces.', desc: 'If a user needs a manual, the interface failed first.' },
  { title: 'Reliable systems.', desc: 'Rate limits, budget caps, and error handling before feature count.' },
  { title: 'Useful automation.', desc: 'AI where it removes real work — not because it\u2019s trendy to add.' },
  { title: 'Constant experimentation.', desc: 'Rebuilding StackRadar from a hackathon entry into a real production split-stack app.' },
];

// The highlighted projects — LocalNodeOps leads (it is a product, shown on
// /products and as the homepage card, so the Work page filters it out).
// ShowNest and Night Desk head the Work page, then StackRadar and TicketHandler.
export const featuredProjects = [
  {
    id: 'localnodeops',
    num: '01',
    title: 'LocalNodeOps',
    tagline: 'Local AI infrastructure and hardware benchmarking platform',
    problem: 'Running LLMs locally means guessing whether a model will fit in your GPU before you download it.',
    build: 'A production-level developer platform built with Astro and Tailwind CSS on Vercel. It evaluates hardware VRAM requirements, runs LLM benchmarks, and integrates an AI chatbot, with automated edge routing, API schema validation, and optimized build performance. The VRAM calculator uses exact model weight sizes synced from the Hugging Face API at build time.',
    challenge: null,
    tags: ['Astro', 'Tailwind CSS', 'Vercel', 'Hugging Face API'],
    status: 'Live',
    liveUrl: 'https://localnodeops.com',
    repoUrl: 'https://github.com/haseebio/localnodeops',
    role: 'Personal project',
    period: null,
  },
  {
    id: 'shownest',
    category: 'fullstack',
    num: '02',
    title: 'ShowNest',
    tagline: 'WhatsApp AI qualification and viewing booking platform for Dubai real-estate agents',
    problem: 'Dubai agents lose leads because enquiries come in at all hours and nobody qualifies the buyer or books the viewing fast enough.',
    build: 'A full platform with an AI buyer chat, listing search over the agent\'s listings, viewing booking, and a live agent dashboard. By a script count the build is 178 files and 24,428 lines, with 41 REST endpoints plus GraphQL, 15 pages, 13 database tables and 293 automated checks.',
    challenge: 'A live test on 25 Dec passed 50 of 52 checks, including a verified demo viewing booking. Honest limit: WhatsApp sending needs a Meta token and is not connected yet, so there are no live WhatsApp replies. The AI chat, booking and dashboard are what works today.',
    tags: ['Next.js', 'Express', 'FastAPI', 'LangChain', 'PostgreSQL', 'Redis/Valkey', 'Socket.io', 'Gemini AI', 'Docker', 'Render'],
    status: 'Live — pilot not started yet',
    liveUrl: 'https://shownest-web.onrender.com',
    repoUrl: 'https://github.com/haseebio/shownest',
    role: 'Solo builder, full-stack + AI',
    period: null,
  },
  {
    id: 'night-desk',
    category: 'ai',
    num: '03',
    title: 'Night Desk',
    tagline: 'AI enquiry answering and booking demo for agencies to show clients',
    problem: 'Clinics and small businesses lose enquiries after hours because nobody answers or books the appointment.',
    build: 'A live demo for a fictional clinic, Northgate Dental, clearly labelled DEMO. It answers enquiries with real AI, books appointments, and shows every lead in an agent dashboard with a follow-up checklist.',
    challenge: 'QA tested with 105 of 105 checks passing. If the AI key fails, it shows a fallback badge instead of pretending. Honest limit: dashboard data resets when the server restarts, so it does not store real leads permanently.',
    tags: ['Next.js', 'React', 'Node.js', 'Gemini AI', 'SQLite', 'Render'],
    status: 'Live demo — not client work',
    liveUrl: 'https://night-desk-ht3v.onrender.com',
    repoUrl: 'https://github.com/haseebio/night-desk',
    role: 'Solo builder, full-stack + AI',
    period: null,
  },
  {
    id: 'stackradar',
    category: 'ai',
    num: '04',
    title: 'StackRadar',
    tagline: 'AI-powered tech-stack trend analyzer',
    problem: 'Developers pick technologies based on hype, not evidence — what\u2019s actually in demand vs. what\u2019s loud on social media.',
    build: 'Processes the 2024 Stack Overflow Developer Survey (65,437 respondents, 180 countries) through a FastAPI backend with 5 rate-limited, input-validated endpoints, and a Next.js + TypeScript frontend with 4 interactive Recharts visualization sections.',
    challenge: 'Built a forecasting model with scikit-learn, trained on 24 months of Google Trends data, to predict 6-month technology demand trajectories — then deployed backend to Render and frontend to Vercel with an automated CI/CD pipeline.',
    tags: ['FastAPI', 'Next.js', 'TypeScript', 'scikit-learn', 'Recharts'],
    status: 'Live',
    liveUrl: 'https://stackradar-dev.vercel.app',
    repoUrl: 'https://github.com/haseebio/stackradar-frontend',
    role: 'Full-Stack Developer',
    period: 'Jun 2026 – Jul 2026',
  },
  {
    id: 'tickethandler',
    category: 'ai',
    num: '05',
    title: 'TicketHandler',
    tagline: 'AI-powered support ticket triage',
    problem: 'Support tickets pile up unsorted — no consistent priority, category, or routing until a human reads every single one.',
    build: 'AI-powered support ticket triage using free API keys (Gemini), with structured JSON output. Tickets are auto-categorized, prioritized, and summarized on submission, then routed by rule. Every AI call returns one fixed JSON schema — no free-text parsing anywhere in the pipeline.',
    challenge: 'Keeping AI cost predictable: hard caps at 10 requests/min and 800/day, enforced server-side, with 12 automated tests covering the triage logic and budget enforcement specifically.',
    tags: ['Node/Express', 'Next.js', 'Postgres', 'Gemini AI', 'JWT auth'],
    status: 'Live',
    liveUrl: 'https://tickethandler-haseeb.vercel.app',
    repoUrl: 'https://github.com/haseebio/ticket-triage',
    role: 'Personal project',
    period: null,
  },
];

export const otherProjects = [
  {
    id: 'openchat',
    category: 'fullstack',
    num: '06',
    title: 'Real-Time Multi-Room Chat App',
    tagline: 'Socket.io-based multi-room chat',
    problem: 'Wanted a real-time messaging system that handles multiple concurrent chat rooms cleanly, not just a single global feed.',
    build: 'Built with Socket.io and Node.js, supporting multiple concurrent chat rooms with persistent message history.',
    challenge: 'User authentication tied to persistent message history stored in MongoDB, so conversations survive reconnects.',
    tags: ['Socket.io', 'Node.js', 'MongoDB'],
    status: 'Live',
    liveUrl: 'https://openchat-live.vercel.app/',
    repoUrl: null,
    role: 'Personal project',
    period: 'Mar 2026 – May 2026',
  },
  {
    id: 'website-health-checker',
    category: 'fullstack',
    num: '07',
    title: 'Website Health Checker',
    tagline: 'Core personal portfolio project',
    problem: 'Wanted a quick way to check a website\u2019s health without digging through multiple separate tools.',
    build: 'A standalone health-check tool, one of the core personal projects in the portfolio lineup.',
    challenge: null,
    tags: [],
    status: 'Live',
    liveUrl: 'https://websitehealthchecker.netlify.app',
    repoUrl: null,
    role: 'Personal project',
    period: null,
  },
  {
    id: 'telco-churn-analysis',
    category: 'data',
    num: '08',
    title: 'Telco Customer Churn Analysis',
    tagline: 'Data analytics learning project',
    problem: 'Which telecom customers leave, and why?',
    build: 'A Jupyter notebook that loads customer data with pandas, groups it by contract type, and charts the churn pattern with matplotlib and seaborn. Result: of 200 customers, 37.0% churned. Month-to-month customers churned at 53.4% against 8.6% for two-year contracts, and 84.3% of the lost monthly revenue came from month-to-month contracts.',
    challenge: 'Honest label: this is a learning project on sample data with only 200 customers. The numbers show a correlation, not a cause.',
    tags: ['Python', 'pandas', 'matplotlib', 'seaborn', 'Jupyter'],
    status: 'Learning project',
    liveUrl: null,
    repoUrl: 'https://github.com/haseebio/telco-churn-analysis',
    role: 'Personal learning project',
    period: null,
  },
];

export const projects = [...featuredProjects, ...otherProjects];

export const aboutTimeline = [
  { stage: 'Curiosity', text: 'Started exploring how software actually works — not just using it.' },
  { stage: 'Learning', text: 'Self-taught the MERN and TypeScript stack, no bootcamp — mostly by building and breaking things.' },
  { stage: 'Building', text: 'Shipped real projects with real backends: an e-commerce platform for a real client, a ticket triage system, a data-driven analyzer.' },
  { stage: 'Automation', text: 'Started integrating AI into products with structured, cost-controlled pipelines — and using AI-assisted tools like Claude Code directly in the build process.' },
  { stage: 'Exploring', text: 'Currently going deeper into Generative AI and where it actually fits into production systems.' },
];

export const nowStatus = {
  learning: 'Generative AI',
  building: 'Real-world full-stack products',
  exploring: 'AI automation and intelligent workflows',
};

export const aboutFacts = [
  { label: 'Location', value: 'Lahore, Pakistan' },
  { label: 'Focus', value: 'Full-stack MERN + AI integration' },
  { label: 'Status', value: 'Open to freelance & internship work' },
  { label: 'Education', value: 'BS Computer Science, University of the Punjab (2025–Present)' },
];

export const contactCopy = {
  headline: 'Have an idea worth building?',
  lead: 'Open to freelance work and internships. If you need a full-stack build — not a mockup, an actual working product — reach out.',
};

// Core competencies — evidence-based, each tied to a real project rather than
// a bare claim. Lives as a section on the Skills page, not a standalone page.
export const coreCompetencies = [
  {
    key: 'crud',
    title: 'CRUD Operations',
    desc: 'Every project starts with getting data creation, retrieval, updates, and deletes right — validated input and indexed queries, before anything else works.',
  },
  {
    key: 'api',
    title: 'API Integration & Mapping',
    desc: 'Wiring third-party APIs into a product cleanly — mapping their data shape into something the rest of the app can actually use, with rate limits and validation on the way in.',
    projectPath: '/projects#stackradar',
    projectLabel: 'See it in StackRadar',
  },
  {
    key: 'auth',
    title: 'Auth & Security',
    desc: 'JWT with refresh token rotation, Google OAuth 2.0, bcrypt hashing — auth that\u2019s designed in from the start, not bolted on at the end.',
  },
  {
    key: 'realtime',
    title: 'Real-time Systems',
    desc: 'Socket.io-based live updates — order status, multi-room chat — built to handle reconnects without losing state.',
    projectPath: '/projects#openchat',
    projectLabel: 'See it in the Chat App',
  },
];

// Per-page SEO — title/description pairs so every route has its own unique
// meta instead of all pages sharing one generic tag (the duplicate-title
// issue flagged in the SEO audit).
export const pageMeta = {
  home: {
    title: `${profile.name} — Full-Stack Developer`,
    description: profile.bio,
  },
  about: {
    title: `About — ${profile.name}`,
    description:
      'CS student and self-taught full-stack developer based in Lahore, Pakistan. Real projects, real backends — not a tutorial portfolio.',
  },
  projects: {
    title: `Work — ${profile.name}`,
    description:
      'Explore full-stack software and developer tools built by Haseeb, featuring LocalNodeOps—a live hardware VRAM calculator and LLM benchmarking platform.',
  },
  skills: {
    title: `Skills — ${profile.name}`,
    description:
      'React, Next.js, Node.js, Python, and AI integration — the stack behind every project, with real evidence for each one.',
  },
  contact: {
    title: `Contact — ${profile.name}`,
    description: contactCopy.lead,
  },
};