export type ProjectCategory = "AI & Agents" | "Full Stack" | "Open Source";

export const categories: ProjectCategory[] = [
  "AI & Agents",
  "Full Stack",
  "Open Source",
];

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface CaseStudySection {
  heading: string;
  body: string[];
}

export interface GalleryPanel {
  title: string;
  caption: string;
  gradient: string;
}

/** Compact BGMI match-summary stat shown on gallery rows (real numbers). */
export interface MatchStat {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  period: string;
  category: ProjectCategory;
  featured: boolean;
  /** BGMI-style match outcome, e.g. "WINNER WINNER" */
  result: string;
  /** BGMI-style match mode, e.g. "RANKED · SOLO" */
  mode: string;
  /** Two headline match stats (eliminations etc.) for the gallery row. */
  matchStats: [MatchStat, MatchStat];
  github: string;
  stack: string[];
  gradient: string;
  summary: string[];
  metrics: ProjectMetric[];
  sections: CaseStudySection[];
  gallery: GalleryPanel[];
}

export const projects: Project[] = [
  {
    slug: "omclaw-bot",
    title: "THE OMCLAW BOT",
    tagline:
      "A production-grade AI agent that turns Slack into an autonomous operations hub.",
    period: "May 2026",
    category: "AI & Agents",
    featured: true,
    result: "WINNER WINNER",
    mode: "RANKED · SOLO · FPP",
    matchStats: [
      { label: "ELIMS", value: "59" },
      { label: "REFLEX", value: "<400ms" },
    ],
    github: "https://github.com/PREETCHAUHAN2005/THE-OM-Bot---Slack",
    stack: [
      "Node.js",
      "TypeScript",
      "Slack Bolt.js",
      "GPT-4o",
      "ChromaDB",
      "mem0.ai",
      "MCP",
      "JSON-RPC",
    ],
    gradient: "from-violet-600 via-fuchsia-600 to-cyan-500",
    summary: [
      "OMCLAW is a production-grade AI agent for Slack that unifies RAG, persistent memory and 59 agentic tools — letting teams semantically retrieve their workspace history and autonomously execute cross-platform operations across GitHub and Notion.",
      "One natural-language command can convert a Slack bug thread into a fully-formed GitHub issue. That's not a demo trick — it's the everyday workflow the system was architected for.",
    ],
    metrics: [
      { value: "59", label: "agentic tools unified" },
      { value: "<400ms", label: "vector search latency" },
      { value: "254+", label: "documents indexed" },
      { value: "47", label: "MCP tools across GitHub & Notion" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Team knowledge dies in Slack scrollback. Decisions, bug reports and context get buried within days, and acting on them means alt-tabbing between Slack, GitHub and Notion, copy-pasting context by hand.",
          "I wanted a single agent that could remember everything the workspace knows, retrieve it semantically, and then act on it across platforms — without a human stitching the tools together.",
        ],
      },
      {
        heading: "A 3-layer context assembly engine",
        body: [
          "Every GPT-4o prompt is enriched by three layers before it ever reaches the model. Layer one: long-term memories from mem0.ai — user preferences, GitHub handles, project context extracted asynchronously across sessions. Layer two: ChromaDB vector search over 254+ indexed workspace documents, returning semantic matches at sub-400ms latency. Layer three: live session context from the current conversation.",
          "The result is an agent that answers like a teammate who was in the room, not a chatbot meeting you for the first time on every message.",
        ],
      },
      {
        heading: "Autonomy via Model Context Protocol",
        body: [
          "I integrated Anthropic's Model Context Protocol (MCP) to expose 47 external tools — 26 for GitHub and 21 for Notion — over JSON-RPC stdio. Combined with 12 native tools, the agent commands 59 operations in total.",
          "This enables genuinely autonomous workflows: 'turn this thread into an issue' resolves the repo, drafts the title and body from thread context, applies labels and returns the link — a single natural-language command replacing a five-tab ritual.",
        ],
      },
      {
        heading: "Memory that outlives the session",
        body: [
          "A background RAG indexing engine re-indexes the workspace on 60-minute intervals, so retrieval never goes stale. In parallel, a cross-session persistent memory pipeline asynchronously extracts user preferences, GitHub handles and project context, then resurfaces them in future conversations.",
          "Ask it about a deployment discussed three weeks ago and it responds with the thread, the decision, and who owns the follow-up.",
        ],
      },
    ],
    gallery: [
      {
        title: "Context Assembly Engine",
        caption:
          "Three layers — mem0.ai memories, ChromaDB retrieval, live session state — fused into every prompt.",
        gradient: "from-violet-600/80 to-fuchsia-500/60",
      },
      {
        title: "MCP Tool Bridge",
        caption:
          "47 GitHub & Notion tools exposed over JSON-RPC stdio via Model Context Protocol.",
        gradient: "from-fuchsia-600/80 to-pink-500/60",
      },
      {
        title: "RAG Indexing Loop",
        caption:
          "Background engine re-indexes 254+ documents every 60 minutes for always-fresh retrieval.",
        gradient: "from-cyan-500/80 to-violet-600/60",
      },
      {
        title: "Persistent Memory Pipeline",
        caption:
          "Asynchronous extraction of preferences and project context that survives across sessions.",
        gradient: "from-indigo-600/80 to-cyan-500/60",
      },
    ],
  },
  {
    slug: "stellaris-hackathon",
    title: "Stellaris Hackathon Website",
    tagline:
      "The full-stack platform behind a 24-hour hackathon — built for hundreds of concurrent participants.",
    period: "Mar 2026",
    category: "Full Stack",
    featured: false,
    result: "TOP 2",
    mode: "RANKED · SQUAD",
    matchStats: [
      { label: "SPEED", value: "+93%" },
      { label: "SQUAD", value: "100s" },
    ],
    github: "https://github.com/PREETCHAUHAN2005/StellarisHackathonWebsite",
    stack: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "WebSockets",
      "Framer Motion",
      "Tailwind CSS",
      "Bun",
    ],
    gradient: "from-cyan-500 via-sky-600 to-indigo-600",
    summary: [
      "The official platform for the 24-hour Stellaris hackathon: registrations, live announcements and event flow for hundreds of concurrent participants — with zero room for downtime once the clock started.",
      "The headline engineering win: MongoDB aggregation pipelines optimised from 3 seconds to 200 milliseconds — a 93% improvement that kept the site instant under peak event load.",
    ],
    metrics: [
      { value: "93%", label: "query time reduction" },
      { value: "3s → 200ms", label: "aggregation pipeline speed-up" },
      { value: "100s", label: "of concurrent participants" },
      { value: "24h", label: "live event window" },
    ],
    sections: [
      {
        heading: "The brief",
        body: [
          "A hackathon website has a brutal traffic profile: near-zero for weeks, then hundreds of participants hitting it simultaneously the moment registrations open — and again every time an announcement drops during the 24-hour event.",
          "It had to look spectacular (this is a hackathon's first impression), stay responsive on every device, and never buckle mid-event.",
        ],
      },
      {
        heading: "The 93% query win",
        body: [
          "Leaderboards and registration views leaned on MongoDB aggregations that initially took ~3 seconds under load. I restructured the pipelines — pushing $match stages first to shrink working sets, adding compound indexes aligned with sort order, and flattening redundant $lookup stages.",
          "The same views now resolve in ~200ms: a 93% improvement, measured under realistic event load rather than an empty dev database.",
        ],
      },
      {
        heading: "Real-time by default",
        body: [
          "Announcements, schedule changes and status updates flow over WebSockets, so every participant's screen updates the moment organisers hit send — no refresh-spamming during a time-boxed event where minutes matter.",
        ],
      },
      {
        heading: "Designed for the crowd",
        body: [
          "The UI is fully responsive Tailwind CSS with Framer Motion transitions, tuned to stay smooth on mid-range phones — because most participants check schedules from their pocket, not a laptop. Bun kept local iteration fast enough to redesign sections between classes.",
        ],
      },
    ],
    gallery: [
      {
        title: "Aggregation Pipeline Surgery",
        caption: "$match-first restructuring and compound indexes: 3s → 200ms.",
        gradient: "from-cyan-500/80 to-sky-600/60",
      },
      {
        title: "Live Announcement Feed",
        caption: "WebSocket-driven updates pushed to every participant instantly.",
        gradient: "from-sky-600/80 to-indigo-600/60",
      },
      {
        title: "Responsive Event UI",
        caption: "Tailwind + Framer Motion, tuned for mid-range phones under load.",
        gradient: "from-indigo-600/80 to-cyan-500/60",
      },
    ],
  },
  {
    slug: "devtinder",
    title: "DevTinder",
    tagline:
      "A developer-first social platform that brings matchmaking to the tech world.",
    period: "2025",
    category: "Full Stack",
    featured: false,
    result: "TOP 5",
    mode: "CLASSIC · SOLO",
    matchStats: [
      { label: "BUILD", value: "SOLO" },
      { label: "COMBAT", value: "LIVE" },
    ],
    github: "https://github.com/PREETCHAUHAN2005/Dev-Tinder-",
    stack: [
      "React.js",
      "Redux",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Socket.io",
      "JWT",
      "Tailwind CSS",
    ],
    gradient: "from-pink-500 via-rose-500 to-violet-600",
    summary: [
      "DevTinder brings the magic of matchmaking to the tech world. Junior devs find mentors, senior engineers give back, and like-minded peers connect to collaborate on side projects — through a swipe-style interface developers instantly understand.",
      "Built end-to-end solo: schema design, JWT auth, the request/accept matching state machine, real-time chat over Socket.io, and a Redux-driven React frontend.",
    ],
    metrics: [
      { value: "E2E", label: "designed & built solo, full stack" },
      { value: "JWT", label: "stateless auth with httpOnly cookies" },
      { value: "Live", label: "real-time chat over Socket.io" },
      { value: "REST", label: "clean, versioned Express API" },
    ],
    sections: [
      {
        heading: "Why DevTinder",
        body: [
          "Finding people to build with is weirdly hard. LinkedIn is too formal, Discord too chaotic. DevTinder bridges the gap: a swipe-style feed of developers where mutual interest becomes a connection — whether you're a junior looking for a mentor or a senior wanting to give back.",
        ],
      },
      {
        heading: "The matching state machine",
        body: [
          "Every connection request moves through an explicit state machine — interested, ignored, accepted, rejected — enforced at the API layer with Mongoose schema validation. Feed queries exclude anyone you've already acted on, using indexed compound queries to keep the feed fast as the user base grows.",
        ],
      },
      {
        heading: "Auth done properly",
        body: [
          "JWT authentication with httpOnly cookies, bcrypt-hashed passwords and middleware-guarded routes. Profile edits are whitelisted field-by-field so a crafted request can't touch protected data — small details that separate a course project from a production mindset.",
        ],
      },
      {
        heading: "Real-time chat",
        body: [
          "Once two developers match, Socket.io opens a private room keyed to the connection. Messages persist to MongoDB so conversations survive refreshes, while the Redux store keeps the UI in sync across tabs.",
        ],
      },
    ],
    gallery: [
      {
        title: "Swipe Feed",
        caption: "Indexed compound queries keep the developer feed instant.",
        gradient: "from-pink-500/80 to-rose-500/60",
      },
      {
        title: "Match State Machine",
        caption: "interested → accepted, enforced at the API layer.",
        gradient: "from-rose-500/80 to-violet-600/60",
      },
      {
        title: "Private Chat Rooms",
        caption: "Socket.io rooms per connection, persisted to MongoDB.",
        gradient: "from-violet-600/80 to-pink-500/60",
      },
    ],
  },
  {
    slug: "open-source",
    title: "Open Source Contributions",
    tagline:
      "Fixing critical bugs in React libraries and Node.js packages used by thousands.",
    period: "2024 — Present",
    category: "Open Source",
    featured: false,
    result: "SEASON ONGOING",
    mode: "SQUAD · GLOBAL",
    matchStats: [
      { label: "ELIMS", value: "10+" },
      { label: "REACH", value: "5K+" },
    ],
    github: "https://github.com/PREETCHAUHAN2005",
    stack: ["React", "JavaScript", "Node.js", "Testing", "SOLID", "Clean Code"],
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    summary: [
      "I'm an active contributor to 5+ open-source projects, including popular React component libraries and Node.js packages. 10+ merged pull requests fixing critical bugs for projects with 5K+ downloads.",
      "Recognised Hacktoberfest 2025 contributor — with every PR held to SOLID principles and clean-code practice, because open source is where your code quality is public record.",
    ],
    metrics: [
      { value: "5+", label: "projects contributed to" },
      { value: "10+", label: "pull requests merged" },
      { value: "5K+", label: "downloads on impacted packages" },
      { value: "2025", label: "recognised Hacktoberfest contributor" },
    ],
    sections: [
      {
        heading: "Why open source",
        body: [
          "Reading production codebases written by hundreds of strangers is the fastest education in software engineering that exists. Every contribution forces you to understand someone else's architecture before you touch it — the exact opposite of greenfield comfort.",
        ],
      },
      {
        heading: "What I contribute",
        body: [
          "My merged PRs span React component libraries and Node.js packages: critical bug fixes, test coverage for edge cases maintainers hadn't hit yet, and refactors that respect the project's existing idioms rather than imposing mine.",
          "Fixing a bug in a package with 5K+ downloads teaches a kind of care no side project can — real users hit your mistakes within hours.",
        ],
      },
      {
        heading: "How I work",
        body: [
          "Read the contributing guide first. Reproduce before claiming. Write the test that fails, then the fix that passes. Keep PRs small enough to review in one sitting. SOLID principles and clean code aren't buzzwords in a public repo — they're the difference between merged and closed.",
        ],
      },
    ],
    gallery: [
      {
        title: "Critical Bug Fixes",
        caption: "10+ merged PRs across React and Node.js ecosystems.",
        gradient: "from-emerald-500/80 to-teal-500/60",
      },
      {
        title: "Hacktoberfest 2025",
        caption: "Recognised contributor, quality-first submissions.",
        gradient: "from-teal-500/80 to-cyan-500/60",
      },
      {
        title: "Tests First",
        caption: "Every fix ships with the failing test that proves it.",
        gradient: "from-cyan-500/80 to-emerald-500/60",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length];
}
