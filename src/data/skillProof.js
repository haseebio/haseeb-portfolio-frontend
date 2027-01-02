// src/data/skillProof.js
// Proof lines for /skills. "projects" come only from the tags and builds in portfolio.js.
// Skills with no project here get a short honest note instead, never a client or production claim.

export const coreStack = ['Next.js', 'TypeScript', 'Node.js', 'Python', 'LangChain', 'PostgreSQL', 'Docker', 'pandas'];

const NONE = 'No project on this site yet.';

export const skillProof = {
  // Frontend
  'React': { projects: ['Night Desk'] },
  'Next.js': { projects: ['ShowNest', 'Night Desk'] },
  'TypeScript': { projects: ['StackRadar'] },
  'JavaScript (ES6+)': { projects: ['Night Desk', 'Real-Time Chat'] },
  'Tailwind CSS': { projects: ['LocalNodeOps'] },
  'Zustand': { note: `State for React apps. ${NONE}` },
  'Recharts': { projects: ['StackRadar'] },
  'Angular': { note: `Component-based framework. ${NONE}` },
  'Redux Toolkit': { note: `Shared state for React. ${NONE}` },
  // Backend
  'Node.js / Express': { projects: ['ShowNest', 'TicketHandler'] },
  'FastAPI (Python)': { projects: ['StackRadar', 'ShowNest'] },
  'REST APIs': { projects: ['ShowNest'] },
  'JWT + refresh rotation': { projects: ['TicketHandler'] },
  'Google OAuth 2.0': { note: `Sign in with Google. ${NONE}` },
  'bcrypt': { note: `Password hashing. ${NONE}` },
  'Helmet.js': { note: `Security headers for Express. ${NONE}` },
  'CORS': { note: `Controls which sites can call an API. ${NONE}` },
  'Django / Python': { note: `Python web framework. ${NONE}` },
  'GraphQL': { projects: ['ShowNest'] },
  // Databases
  'MongoDB': { projects: ['Real-Time Chat'] },
  'Mongoose ODM': { note: `Object mapping for MongoDB. ${NONE}` },
  'PostgreSQL': { projects: ['ShowNest', 'TicketHandler'] },
  'Redis': { projects: ['ShowNest'] },
  'MySQL': { note: `Relational database. ${NONE}` },
  // Real-time
  'Socket.io': { projects: ['Real-Time Chat', 'ShowNest'] },
  'BullMQ queues': { note: `Background job queues. ${NONE}` },
  'WebSockets': { note: `Two-way live connection. ${NONE}` },
  // Infra
  'Git / GitHub': { projects: ['ShowNest', 'Night Desk'], label: 'Code on GitHub:' },
  'GitHub Actions CI/CD': { note: `Automated builds and tests. ${NONE}` },
  'Docker Compose': { projects: ['ShowNest'], label: 'Docker in' },
  'Vercel / Render / Netlify': { projects: ['ShowNest', 'Night Desk', 'LocalNodeOps'], label: 'Hosted:' },
  'AWS Services': { note: `Cloud hosting services. ${NONE}` },
  // AI
  'Gemini API integration': { projects: ['TicketHandler', 'Night Desk', 'ShowNest'] },
  'Claude Code': { note: 'AI tooling I use to build faster.' },
  'GPT-4o-mini (via n8n)': { note: `Automation model. ${NONE}` },
  'Structured JSON pipelines': { projects: ['TicketHandler'] },
  'OpenAI API': { note: `OpenAI models from my own code. ${NONE}` },
  'Autonomous Agents (LangChain)': { projects: ['ShowNest'] },
  'Vector Databases (RAG — Pinecone / pgvector)': { note: 'Build service. No proof project yet.' },
  // Data
  'Python': { projects: ['Telco Churn Analysis', 'StackRadar'] },
  'scikit-learn': { projects: ['StackRadar'] },
  'Matplotlib': { projects: ['Telco Churn Analysis'], label: 'Churn charts in' },
  'pandas': { projects: ['Telco Churn Analysis'] },
  'NumPy': { note: `Numerical arrays and maths. ${NONE}` },
  'Seaborn': { note: 'Learning. Listed in the Telco project requirements, not used in its chart.' },
  'Exploratory Data Analysis (EDA)': { projects: ['Telco Churn Analysis'] },
  'Data Analytics': { projects: ['Telco Churn Analysis'] },
};