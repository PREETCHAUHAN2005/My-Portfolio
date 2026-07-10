export const profile = {
  name: "Preet Chauhan",
  firstName: "Preet",
  monogram: "PC",
  roles: [
    "Deep Learning Researcher",
    "Agentic AI Builder",
    "Full-Stack Engineer (MERN)",
    "Open Source Advocate",
  ],
  location: "New Delhi, India",
  availability: "Open to relocation · internships · research collabs",
  email: "chauhanpreet271105@gmail.com",
  intro:
    "Third-year CS undergrad with 2 years of production MERN experience, now deep in the fundamentals of deep learning and agentic AI — shipping systems that remember, reason and act.",
  bio: [
    "I'm a curious third-year Computer Science undergrad from New Delhi. For my first two years I lived inside the MERN stack — shipping products end-to-end, obsessing over query performance, real-time systems and interfaces that hundreds of people could hammer at once.",
    "Then agentic AI pulled me in. Since the end of my third semester I've been studying the fundamentals of deep learning while building agents that actually do things: RAG pipelines with sub-400ms retrieval, persistent memory that survives sessions, and Model Context Protocol integrations that let a Slack thread turn itself into a GitHub issue.",
    "When I'm not building, I'm contributing — 10+ merged PRs across React component libraries and Node.js packages, and a recognised Hacktoberfest 2025 contributor. I believe the best way to learn a system is to fix its bugs.",
  ],
  socials: {
    github: "https://github.com/PREETCHAUHAN2005",
    linkedin: "https://www.linkedin.com/in/chauhan-preet/",
    x: "https://x.com/PreetChauhan27",
  },
};

/** BGMI-flavoured player identity — the visitor is the Guest, Preet is the Player. */
export const player = {
  tier: "CONQUEROR",
  server: "ASIA · NEW DELHI",
  seasonRange: "S1 2023 — S4 2026",
  squad: "OPEN SOURCE",
};

/** Lines shown on the boot / matchmaking intro screen. */
export const bootLines = [
  "CONNECTING TO LOBBY · ASIA SERVER",
  "AUTH: GUEST MODE — NO SIGN-UP REQUIRED",
  "LOADING PLAYER DATA: PREET CHAUHAN",
];

export const stats = [
  { value: "2+", label: "years shipping MERN products" },
  { value: "59", label: "agentic tools unified in one AI agent" },
  { value: "10+", label: "open-source PRs merged" },
  { value: "93%", label: "query-time cut on a live event site" },
];

export interface SkillGroup {
  slot: string;
  title: string;
  accent: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    slot: "PRIMARY WEAPON",
    title: "AI & Research",
    accent: "from-flare-violet to-flare-cyan",
    skills: [
      "Deep Learning",
      "Agentic AI",
      "RAG Pipelines",
      "Model Context Protocol",
      "ChromaDB",
      "GPT-4o",
      "mem0.ai",
      "Python",
    ],
  },
  {
    slot: "SECONDARY WEAPON",
    title: "Backend",
    accent: "from-flare-violet to-flare-cyan",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "Socket.io",
      "JWT Auth",
      "WebSockets",
    ],
  },
  {
    slot: "ATTACHMENTS",
    title: "Frontend",
    accent: "from-flare-violet to-flare-cyan",
    skills: [
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Framer Motion",
      "React Router",
    ],
  },
  {
    slot: "UTILITY",
    title: "DevOps & Tools",
    accent: "from-flare-violet to-flare-cyan",
    skills: ["AWS", "Docker", "CI/CD", "Git & GitHub", "Bun", "Postman"],
  },
  {
    slot: "SCOPE",
    title: "Focus Areas",
    accent: "from-flare-violet to-flare-cyan",
    skills: ["System Design", "Open Source", "DevTools", "AGI Research"],
  },
];

export interface JourneyStop {
  season: string;
  tier: string;
  period: string;
  title: string;
  body: string;
}

export const journey: JourneyStop[] = [
  {
    season: "S1",
    tier: "BRONZE",
    period: "2023",
    title: "First drop on the map",
    body: "Started B.Tech in Computer Science & Engineering and fell straight into web development — HTML to React in one caffeinated semester.",
  },
  {
    season: "S2",
    tier: "DIAMOND",
    period: "2023 — 2025",
    title: "Two years of full-stack MERN",
    body: "Built DevTinder, the Stellaris hackathon platform and more. Learned what production means: auth, sockets, aggregation pipelines, and UIs that survive hundreds of concurrent users.",
  },
  {
    season: "S3",
    tier: "CROWN",
    period: "2025",
    title: "Squadded up with open source",
    body: "10+ merged PRs across React component libraries and Node.js packages with 5K+ downloads. Recognised Hacktoberfest 2025 contributor.",
  },
  {
    season: "S4",
    tier: "CONQUEROR",
    period: "2026 — present",
    title: "Deep learning & agentic AI",
    body: "Studying DL fundamentals seriously while shipping THE OMCLAW BOT — a production-grade Slack agent with RAG, persistent memory and 59 tools. This is the endgame I want.",
  },
];

/** Rank-tier colours for season chips (border/bg/text utility classes). */
export const tierColors: Record<string, string> = {
  BRONZE: "border-[#b0793f]/40 bg-[#b0793f]/10 text-[#cf9a5e]",
  DIAMOND: "border-[#7fb2c9]/40 bg-[#7fb2c9]/10 text-[#a5d2e6]",
  CROWN: "border-[#c9a24b]/40 bg-[#c9a24b]/10 text-[#e0be6a]",
  CONQUEROR: "border-flare-violet/50 bg-flare-violet/10 text-flare-cyan",
};

/** Raw tier hex — for the rank-progression node dots and fill. */
export const tierHex: Record<string, string> = {
  BRONZE: "#cf9a5e",
  DIAMOND: "#a5d2e6",
  CROWN: "#e0be6a",
  CONQUEROR: "#f4b860",
};
