import { profile } from "./profile";

export const categories = ["Deep learning", "Prompt engineering", "Full stack", "Open source"] as const;
export type Category = (typeof categories)[number];
type Link = { label: string; href: string };
type Note = { title: string; detail: string };

export interface Project {
  slug: string;
  title: string;
  category: Category;
  period: string;
  summary: string;
  contribution: string;
  stack: string[];
  source: Link;
  metrics: { value: string; label: string }[];
  notes: Note[];
}

export const classifierTest = {
  size: 50,
  models: [
    { label: "4 layers", name: "Four-layer network", correct: 40 },
    { label: "2 layers", name: "Two-layer baseline", correct: 36 },
  ],
};

export const classifier: Project = {
  slug: "cat-image-classifier",
  title: "Cat Image Classifier",
  category: "Deep learning",
  period: "Aug 2026",
  summary: "A cat or a non-cat? I built logistic regression and dense neural networks from scratch to see what model depth changed on a small image dataset.",
  contribution: "For this DeepLearning.AI coursework, I flattened and normalized 64 × 64 RGB images, then implemented forward propagation, backpropagation and gradient descent in NumPy. I compared both networks on the same 50 held-out images.",
  stack: ["Python", "NumPy"],
  source: { label: "Kaggle notebook", href: "https://www.kaggle.com/code/preetchauhan19/cat-classifier" },
  metrics: [
    { value: "80%", label: "Four-layer test accuracy on 50 images" },
    { value: "72%", label: "Two-layer test accuracy on the same 50 images" },
    { value: "98.6%", label: "Four-layer training accuracy on 209 images" },
  ],
  notes: [
    { title: "Prepare the inputs", detail: "Flattening a 64 × 64 RGB image gives 12,288 input values. I normalized the pixels before passing them into the models." },
    { title: "Compare the networks", detail: "The two-layer network got 36 of the 50 held-out images right. The four-layer network got 40 right, an eight-percentage-point improvement on this test set." },
    { title: "Interpret the gap", detail: "The four-layer model scored 98.6% on 209 training images and 80% on the test images. With 50 test examples, each correct prediction changes test accuracy by two percentage points." },
  ],
};

const github = profile.socials.github;
const annotateRepo = github + "/AnnotateIQ";
const omRepo = github + "/THE-OM-Bot---Slack";

const annotateIQ: Project = {
  slug: "annotateiq",
  title: "AnnotateIQ",
  category: "Prompt engineering",
  period: "Aug – Oct 2026",
  summary: "A payment-risk annotation tool that gives a reviewer a risk label, a proposed action and the event details behind them.",
  contribution: "I designed prompts for nine agent roles and validated their outputs with Zod. I combined three samples from the fraud-reasoning agent with an adjudicator so disagreements and low-confidence cases could go to human review.",
  stack: ["TypeScript", "Next.js", "Prisma", "Zod", "SSE"],
  source: { label: "GitHub repository", href: annotateRepo },
  metrics: [
    { value: "9", label: "Agent roles across risk and failure jobs" },
    { value: "3", label: "Samples from the fraud-reasoning agent" },
    { value: "85%", label: "Configurable routing confidence threshold" },
  ],
  notes: [
    { title: "Bound the question", detail: "The transaction specialist considers amount, time of day, payment method and history. It returns a risk level and entries naming each feature, observation and impact." },
    { title: "Resolve disagreements", detail: "The reasoning prompt combines specialist signals into a label and action. The adjudicator checks the proposal before routing. A reviewer can inspect the evidence and resolve a disputed case." },
    { title: "Evaluate predictions", detail: "I evaluated predictions on held-out IEEE-CIS fraud data using precision, recall, F1 and a confusion matrix. I used Fleiss’ kappa to measure agreement." },
  ],
};

const omClaw: Project = {
  slug: "omclaw-bot",
  title: "OM Claw",
  category: "Prompt engineering",
  period: "May 2026",
  summary: "A Slack assistant that looks up a team’s past discussions and can act on requests using GitHub and Notion tools.",
  contribution: "I built this Slack assistant with guidance from a Vizuara instructor and used Claude Code for parts of the implementation. I connected retrieved messages, saved memories and the current conversation to the model. The system prompt directs the assistant to the appropriate search or tool.",
  stack: ["TypeScript", "Slack Bolt", "GPT-4o", "ChromaDB", "MCP"],
  source: { label: "GitHub repository", href: omRepo },
  metrics: [
    { value: "GitHub + Notion", label: "External tool integrations via MCP" },
    { value: "ChromaDB", label: "Semantic retrieval over indexed messages" },
  ],
  notes: [
    { title: "Recall a decision", detail: "For a question about a past discussion, the prompt directs the model to search indexed Slack history. A request for the latest messages goes to live channel history." },
    { title: "Choose a tool", detail: "A request to create a GitHub issue maps to the issue tool. When the GitHub username is missing, the instructions tell the assistant to ask for it." },
    { title: "Carry context forward", detail: "The agent assembles retrieved Slack context, relevant user memories and the current conversation before asking the model to respond." },
  ],
};

export const promptProjects = [
  {
    project: annotateIQ,
    domain: "Payment risk",
    instruction: "Assess the payment signals, recommend an action and cite the event features behind it.",
    purpose: "I designed specialist prompts so a reviewer can trace a risk label back to the event.",
    promptUrl: annotateRepo + "/blob/1f5919644164945caf78211463c4f1ed143cea30/src/lib/agents.ts#L64-L148",
    examples: [
      { label: "Transaction", question: "What makes this payment unusual?", instruction: "The transaction analyst examines the amount, time, payment method and history. Each observation must name its feature and impact.", output: "transaction_risk", detail: "Risk level + supporting observations" },
      { label: "Behavior", question: "Do these attempts form a pattern?", instruction: "The behavioral analyst checks velocity, account age, failed attempts and refunds. It names a pattern and returns the observations behind it.", output: "behavioral_pattern", detail: "Pattern + supporting observations" },
      { label: "Device", question: "What does the device evidence show?", instruction: "The device analyst checks device reuse, unusual device types and mismatches between IP, billing or shipping information.", output: "device_risk", detail: "Device risk + supporting observations" },
    ],
  },
  {
    project: omClaw,
    domain: "Slack assistant",
    instruction: "Search indexed history for past discussions. Read live channel history when someone asks for the latest messages.",
    purpose: "I connected Slack history and external tools so the assistant could look up information for teammates.",
    promptUrl: omRepo + "/blob/9350adbba7eb1596762c865cd4540aaf4a398ba4/src/agents/agent.ts#L85-L115",
    examples: [
      { label: "Past decision", question: "What did we decide about the release last month?", instruction: "A question about an earlier discussion sends the assistant to the indexed Slack knowledge base.", output: "search_knowledge_base", detail: "Search indexed conversations" },
      { label: "Latest messages", question: "What’s new in this channel today?", instruction: "A request for recent messages sends the assistant to live channel history.", output: "get_channel_history", detail: "Read recent Slack messages" },
      { label: "Find a doc", question: "Where’s the release checklist in Notion?", instruction: "Naming a Notion document directs the assistant to search the workspace for a matching page.", output: "notion_search", detail: "Look up a Notion page" },
    ],
  },
];

export const projects: Project[] = [
  classifier,
  annotateIQ,
  omClaw,
  {
    slug: "stellaris-hackathon",
    title: "Stellaris Hackathon Website",
    category: "Full stack",
    period: "Mar 2026",
    summary: "A full-stack website my team built for a 24-hour hackathon.",
    contribution: "I co-developed the event website and optimized a MongoDB aggregation pipeline. Query time fell from three seconds to 200 milliseconds.",
    stack: ["MongoDB", "Express", "React", "Node.js", "WebSockets"],
    source: { label: "GitHub repository", href: github + "/StellarisHackathonWebsite" },
    metrics: [{ value: "3 s → 200 ms", label: "Aggregation query time" }, { value: "93%", label: "Reduction in query time" }],
    notes: [
      { title: "Team delivery", detail: "We built the full-stack website for the 24-hour Stellaris event. The project combined a MERN application with WebSockets." },
      { title: "My contribution", detail: "I optimized the MongoDB aggregation pipeline. The recorded timings compare the query before and after that change." },
    ],
  },
  {
    slug: "devtinder",
    title: "DevTinder",
    category: "Full stack",
    period: "Jan 2025",
    summary: "A platform where developers can discover peers, connect and share experiences.",
    contribution: "I built the MERN application and added caching to its Express API. Across an API with 75+ endpoints, the caching work reduced database queries by 60%.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    source: { label: "GitHub repository", href: github + "/Dev-Tinder-" },
    metrics: [{ value: "60%", label: "Reduction in database queries" }, { value: "75+", label: "Endpoints in the Express API" }],
    notes: [
      { title: "Developer connections", detail: "A developer can discover profiles, send a connection request and chat with a connection." },
      { title: "Database traffic", detail: "I added caching to reduce repeated reads. The reported reduction measures the number of database queries." },
    ],
  },
  {
    slug: "open-source",
    title: "Open Source Contributions",
    category: "Open source",
    period: "Including Hacktoberfest 2025",
    summary: "Contributions to React component libraries and Node.js packages.",
    contribution: "I authored 10+ merged pull requests across 5+ open-source projects and participated in Hacktoberfest 2025.",
    stack: ["React", "Node.js", "Git", "GitHub"],
    source: { label: "GitHub profile", href: github },
    metrics: [{ value: "10+", label: "Merged pull requests" }, { value: "5+", label: "Open-source projects" }],
    notes: [
      { title: "Code contributions", detail: "My merged work spans React component libraries and Node.js packages." },
      { title: "Community", detail: "I took part in Hacktoberfest 2025 and received Top Contributor recognition at Open Source Week." },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
