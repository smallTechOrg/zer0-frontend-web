/* Copy for the Zer0 umbrella homepage (zer0.smalltech.in).
   Source: SMA-8 brief (draft messaging). Lines marked "draft" were written for
   this page and still need the owner's review. Voice: brief, confident, product-led. */

export const CONTACT_EMAIL = "contact@smalltech.in";
export const TRAINING_URL = "https://smalltech.in/?utm_source=st-zer0#training";

export const hero = {
  eyebrow: "Zer0 by smallTech",
  titleLead: "The multi-agent OS for",
  titleAccent: "businesses.",
  oneLiner: "Agents do the busywork. You make the calls.",
  body:
    "Zer0 runs your sales, website chat, data and cloud on agents that work end to end, with approval gates where it matters and an audit trail for everything.",
};

/* Illustrative run shown beside the hero. */
export const sampleRun: { who: "Agent" | "You"; step: string }[] = [
  { who: "Agent", step: "Reads the enquiry, pulls the history" },
  { who: "Agent", step: "Drafts the reply and quote" },
  { who: "You", step: "Approve, edit or reject" },
  { who: "Agent", step: "Sends, logs, follows up" },
];

export const comparison = {
  classical: {
    title: "Classical workflow",
    points: [
      "Copy-paste between tools",
      "Hand-offs wait on people",
      "Busywork and decisions in one queue",
      "History lives in people's heads",
    ],
  },
  agentic: {
    title: "Zer0 workflow",
    points: [
      "Agents run the steps end to end",
      "You approve at clear gates",
      "Work moves the moment it's ready",
      "Every action logged",
    ],
  },
};

export const steps = [
  { title: "Map", body: "Pick one workflow. Find the busywork." },
  { title: "Ship", body: "Deploy an agent with approval gates." },
  { title: "Run", body: "Measure, tune, then take on the next workflow." },
];

export type Product = {
  title: string;
  description: string;
  url?: string;
  cta?: string;
  altUrl?: string;
  altCta?: string;
  featured?: boolean;
  points?: string[];
};

export const products: Product[] = [
  {
    title: "sales0",
    featured: true,
    description: "The AI-native CRM. From buyer intent to booked follow-up.",
    points: [
      "Finds buyer enquiries",
      "Keeps the CRM current",
      "Drafts outreach you approve",
      "Follows up on schedule",
    ],
    url: "https://sales0.smalltech.in",
    cta: "Visit sales0",
  },
  {
    title: "chatbot0",
    description: "An AI chat agent on your website and WhatsApp. Answers customers, captures leads, lets you take over any chat.",
    url: "https://chatbot0.smalltech.in",
    cta: "Visit chatbot0",
  },
  {
    title: "workshop0",
    description: "The Trainer Network for Gen AI trainers. Drop your CV, get matched to workshops and roles.",
    url: "https://workshop0.smalltech.in",
    cta: "Visit workshop0",
  },
  {
    title: "code0",
    description: "Describe an idea, get a working app. A few quick questions, then a live demo link.",
    url: "https://code0.smalltech.in",
    cta: "Visit code0",
  },
  {
    title: "cloud0",
    description: "What needs attention in your Google Cloud. Issues, cost by product, what to fix first.",
    url: "https://cloud0.smalltech.in",
    cta: "Visit cloud0",
  },
  {
    title: "router0",
    description: "One OpenAI-compatible endpoint. Your keys, any model, automatic failover.",
    url: "https://router0.smalltech.in",
    cta: "Visit router0",
  },
  {
    title: "scraper0",
    description: "Websites into structured data. AI learns each site once, then every read runs without it.",
    url: "https://scraper0.smalltech.in",
    cta: "Visit scraper0",
  },
  {
    title: "zero-shot-harness",
    description: "Claude Code skills that ship. One-line idea in, tested project out.",
    url: "https://github.com/smallTechOrg/zero-shot-harness",
    cta: "View on GitHub",
  },
];

/* Coming next — one-liners drafted from each repo's description. */
export const upcoming: { title: string; description: string }[] = [
  { title: "inbox0", description: "Every inbox, triaged. Email, WhatsApp, Instagram, LinkedIn." },
  { title: "recruiter0", description: "Hiring on autopilot. Sourcing to shortlist." },
  { title: "account0", description: "Back office and compliance, on autopilot. Books, GST, TDS." },
];

export const principles = [
  { title: "Human in the loop", body: "Agents prep. You approve." },
  { title: "Audit everything", body: "Every step logged. Nothing hidden." },
  { title: "One workflow first", body: "Prove it, then scale." },
  { title: "Outcome-based pricing", body: "Pay for results, not seats." },
];

export const closing = {
  title: "Start with one workflow.",
  body: "Tell us what eats your week. We'll show you the agent for it.",
};
