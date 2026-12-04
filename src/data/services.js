// src/data/services.js
// Eleven services. Proof links only where a real project exists; every other card is a plain build service.
// No numbers, clients or results are claimed anywhere in this file.

const BUILD = null; // no proof project yet

export const servicesIntro =
  'Services for small businesses that want a website or an AI system that does real work, not a demo.';

export const services = [
  {
    id: 'ai-agents',
    name: 'Multi-Agent AI & Workflow Automation',
    desc: 'AI agents that handle a repetitive job from start to finish. They read the input, decide, and update your tools, so you can focus on the business.',
    proof: {
      note: 'Working example: AI-powered support ticket triage with Gemini and a fixed JSON output.',
      links: [{ label: 'TicketHandler', to: '/projects#tickethandler' }],
    },
  },
  {
    id: 'call-agents',
    name: 'AI Outbound & Inbound Call Agents',
    desc: 'Voice agents that answer calls, qualify the caller and book the next step, so no call goes unanswered.',
    proof: BUILD,
  },
  {
    id: 'voice-speech',
    name: 'Neural AI Voice & Speech Systems',
    desc: 'Natural, human-sounding voice inside your product, working in real time.',
    proof: BUILD,
  },
  {
    id: 'rag',
    name: 'Enterprise RAG & Private Knowledge Hubs',
    desc: 'Your own documents become an assistant that answers from your data, and the data stays private.',
    proof: BUILD,
  },
  {
    id: 'chatbots',
    name: 'Intelligent Conversational Chatbots',
    desc: 'Chatbots for your website, WhatsApp and Telegram that answer questions around the clock and hand over to a person when it matters.',
    proof: {
      note: 'Related work: AI triage built with a fixed output format. It is not a shipped chatbot.',
      links: [{ label: 'TicketHandler', to: '/projects#tickethandler' }],
    },
  },
  {
    id: 'saas',
    name: 'Scalable Multi-Tenant SaaS Development',
    desc: 'Take an idea from MVP to a commercial product: multi-user accounts, billing, roles and room to grow.',
    proof: {
      note: 'Related work: full-stack products I built and run.',
      links: [
        { label: 'StackRadar', to: '/projects#stackradar' },
        { label: 'localnodeops.com', to: '/products#localnodeops' },
        { label: 'truehomecalc.com', to: '/products#truehomecalc' },
      ],
    },
  },
  {
    id: 'web-apps',
    name: 'Modern Web Application Engineering',
    desc: 'Fast, high-converting websites and web apps that load quickly and work on every screen.',
    proof: {
      note: 'Client work: a full-stack e-commerce platform. It is not live yet.',
      links: [{ label: 'SK Traders', to: '/projects#sk-traders' }],
    },
  },
  {
    id: 'mobile',
    name: 'Cross-Platform Mobile App Engineering',
    desc: 'One codebase that runs on iOS, Android and the web.',
    proof: BUILD,
  },
  {
    id: 'edge-apis',
    name: 'High-Throughput Edge APIs & Streaming',
    desc: 'APIs and streaming that stay fast when traffic is heavy.',
    proof: BUILD,
  },
  {
    id: 'devops',
    name: 'Cloud Infrastructure, DevOps & CI/CD',
    desc: "Deployments that don't break: automated builds, backups and updates without downtime.",
    proof: {
      note: 'How I ship my own products: Docker Compose, GitHub Actions, Vercel, Render and Netlify.',
      links: [{ label: 'My products', to: '/products' }],
    },
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce & Digital Store',
    desc: "An online store with secure payments and a checkout that doesn't lose buyers.",
    proof: {
      note: 'Client work: a storefront, admin panel and backend API. It is not live yet.',
      links: [{ label: 'SK Traders', to: '/projects#sk-traders' }],
    },
  },
];

// Three items, same order and wording on the homepage and at the top of /skills.
export const expertItems = [
  {
    title: 'AI Agents & Workflow Automation',
    line: "I build agents that take a job off your plate completely: read, decide, act, with cost limits and a fallback when they're unsure.",
    proofLabel: 'Proof',
    links: [{ label: 'TicketHandler', to: '/projects#tickethandler' }],
  },
  {
    title: 'Full-Stack Web & SaaS Development',
    line: 'I ship complete products, not demos: frontend, backend, database, billing, deploys.',
    proofLabel: 'Proof',
    links: [
      { label: 'StackRadar', to: '/projects#stackradar' },
      { label: 'localnodeops.com', to: '/products#localnodeops' },
      { label: 'truehomecalc.com', to: '/products#truehomecalc' },
    ],
  },
  {
    title: 'Conversational AI Chatbots',
    line: "Bots that answer from your business's own information and hand over to a human when it matters.",
    proofLabel: 'Related work',
    links: [{ label: 'TicketHandler', to: '/projects#tickethandler' }],
  },
];