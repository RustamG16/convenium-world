/**
 * Convenium.World presentation: every text on the page. Components only render this file.
 * Written 8 Dec 2026 for the WKO talk on 9 Dec 2026; extended 9 Dec 2026 into a full presentation
 * for the WKO, investors and event organisers. English only.
 *
 * sources (every claim traces to one of these; "context" overrides "masterplan" where they differ):
 *   plan        = C:\Users\marij\.claude\plans\c-users-marij-projects-hub-imp-encapsulated-bengio-of-bc862160-6443-47b1-8886-0d5a786b8fd8.md (Part 1, Part 2)
 *   context     = C:\Users\marij\Projects\Convenium.World\CONVENIUM-CONTEXT.md (state as of 8 Dec 2026)
 *   readme      = C:\Users\marij\Projects\Convenium.World\README.md (registry slugs, colours, emblems, orchestrators)
 *   glance      = C:\Users\marij\Projects\convenium-hq\knowledge\guides\19-convenium-at-a-glance.md
 *   masterplan  = C:\Users\marij\Projects\ArkhEthos\docs\CONVENIUM-MASTERPLAN.md (20 Oct 2026; only [F] used as fact, [P] as plans, [U] as open)
 *   brand       = C:\Users\marij\Projects\convenium-hq\knowledge\brand\README.md
 *   site        = C:\Users\marij\OneDrive\Desktop\Convenium\content\site.ts, about.ts, universe.ts
 *   captain     = C:\Users\marij\Projects\Hub_improvement\orchestrators\marketing-captain.md
 *   founder     = owner decision of 9 Dec 2026 relayed by the orchestrating session (apps as ships, Marketing demo
 *                 at ./marketing/, Design leads to the Shipyard, Media Studio renamed Video Studio, Coming soon)
 *
 *   meta          : masterplan header (motto), context §1
 *   journey       : masterplan header (motto "One System. Many Realities."), context §1
 *   summary       : context §1, §4; masterplan §1 ([F] pre-revenue, 20 Oct 2026), §9, §11, §14
 *   worlds        : plan (worlds table), readme (colours, emblems), context §2 and §4 (states), founder (9 Dec)
 *   idea          : masterplan §1, §2, §5.1 ([O], framed as Rustam's own observation), context §1 and §4 (business position)
 *   problem       : masterplan §5.1 ([O]), §5.2 ([O]/[I]); context §1
 *   market        : masterplan §6.1 ([F/O] beachhead, [F] pillars on convenium.at), §6.2 ([U] size); context §4 (hotels)
 *   howItWorks    : site/about.ts (process: consultation and Design DNA, catalog, presence, build, launch after confirm);
 *                   masterplan §7.1 (Design run, gates), §7.2 (process [F], handover: code, design, domain), §8 (retainers [U]);
 *                   context §3 (workflow stages, owner gates), §5 (visit or letter)
 *   ecosystem     : context §2, §3, §4; glance §2 to §4; readme; masterplan §7.1 ([F] counts, 20 Oct 2026);
 *                   plan Part 1 §4, Part 2 (engine, "Connect this computer", Online/Offline), Part 4 (Video Studio tools); founder
 *   connect       : readme (registry, request flow), context §3, plan Part 1 §4 and Part 2 (engine, "Connect this computer")
 *   agents        : readme (department orchestrators), captain, context §3 (workflow gates), masterplan §7.1 (Design agents)
 *   businessModel : masterplan §8 (streams and status), §7.2 (services [F]); context §4 (no prices public)
 *   goToMarket    : masterplan §9 (each item labelled), context §4 and §5 (visit or posted letter; consent rules)
 *   whyUs         : site/site.ts (Design DNA, code owned by the client), masterplan §6.3 angle and §7.2, context §1, §3, §5
 *   company       : context §1 (two owners, Klagenfurt), masterplan §1 ([F] pre-revenue 20 Oct 2026), §3, §11 ([U] legal form, options [R]);
 *                   site/about.ts (roles); current page journey label "Klagenfurt, 2026"
 *   showreel      : plan Part 1 §6 and Part 4
 *   brand         : brand, plan (stack: fonts)
 *   academy       : masterplan §4 table and §7.7 (all [P]); plan (no "learning styles" claim)
 *   roadmap       : context §4 (live, planned), masterplan §10 ([P] phases)
 *   risks         : masterplan §13 (focus, key person, platform dependency, pre-revenue, client data), context §1
 *   ask           : masterplan §9 item 7 ([P] partners), §11, §12, §14 items 5, 6, 10, 12
 *   universeWindow: founder (9 Dec); convenium.at/universe link; embedUrl empty until the site allows embedding
 *   faq           : masterplan §1, §8, §11, §13, §15; context §1, §4, §5
 *   traction      : masterplan §1 and §15 ([F] as of 20 Oct 2026); NOT confirmed by Rustam (plan, open points)
 *   about         : site/about.ts (Rustam bio, roles), masterplan §3 ([F] profile), context §1
 *   contact       : site/site.ts (url); email left empty for Rustam to fill
 */

/* ---------- Types ---------- */

/** The only state labels the page may show. */
export type AppState = "Live" | "Runs on your computer" | "In build" | "Coming soon";

/** How a claim may be shown: fact (with its date), the founder's own observation, a plan, or open. */
export type ClaimKind = "Fact" | "Observation" | "Plan" | "Open";

export type Meta = { title: string; description: string };

export type Journey = {
  cards: { label: string; title: string; line: string }[];
  scrollCue: string;
  skip: string;
};

export type Summary = {
  id: string;
  headline: string;
  lead: string;
  rows: { label: string; body: string }[];
  note: string;
};

export type World = {
  id: string;
  name: string;
  /** Registry colour from readme where one exists; see the REVIEW notes where it does not. */
  color: string;
  emblem: string;
  state: AppState;
  /** One line under the name. */
  line: string;
  /** Panel text shown when the world is clicked. */
  panel: string;
  /** Address the "Open" button goes to; null = no link (the panel says why). */
  href: string | null;
  /** Label of the panel's button. */
  action: string | null;
  /** Screenshot paths for the panel; filled by the media helper. */
  screenshot: string[];
};

export type Idea = {
  headline: string;
  problem: { title: string; body: string };
  answer: { title: string; body: string };
  audience: { title: string; body: string };
};

export type Problem = {
  id: string;
  headline: string;
  intro: string;
  observations: { title: string; body: string }[];
  inside: { title: string; body: string };
  evidence: string;
};

export type Market = {
  id: string;
  headline: string;
  intro: string;
  segments: { title: string; body: string; kind: ClaimKind }[];
  size: { title: string; body: string };
};

export type HowItWorks = {
  id: string;
  headline: string;
  intro: string;
  steps: { title: string; body: string }[];
  rule: string;
};

/** The longer text for one app: what it does, a normal day, live versus planned, and how it meets the hub. */
export type AppDetail = {
  what: string;
  day: string;
  live: string[];
  planned: string[];
  hub: string;
};

export type AppBlock = {
  id: string;
  name: string;
  color: string;
  emblem: string;
  headline: string;
  body: string;
  facts: [string, string, string];
  state: AppState;
  /** Screenshot paths; filled by the media helper. */
  screenshot: string[];
  href: string | null;
  /** Label for the app's link, where it has one. */
  action: string | null;
  detail: AppDetail;
};

export type Connect = {
  headline: string;
  nodes: { id: string; label: string; line: string }[];
  paragraph: string;
};

export type Agents = {
  headline: string;
  intro: string;
  example: { name: string; department: string; lines: string[] };
  rules: string[];
  note: string;
};

export type BusinessModel = {
  id: string;
  headline: string;
  intro: string;
  streams: { title: string; body: string; kind: ClaimKind }[];
  pricing: string;
  open: string;
};

export type GoToMarket = {
  id: string;
  headline: string;
  intro: string;
  channels: { title: string; body: string; kind: ClaimKind }[];
  rule: string;
};

export type WhyUs = {
  id: string;
  headline: string;
  intro: string;
  points: { title: string; body: string }[];
};

export type Company = {
  id: string;
  headline: string;
  facts: { label: string; value: string; kind: ClaimKind }[];
  team: { name: string; role: string; does: string }[];
  note: string;
};

export type Showreel = {
  headline: string;
  line: string;
  items: { id: string; title: string; caption: string; src: string; poster: string }[];
};

export type Brand = {
  headline: string;
  line: string;
  mark: { title: string; body: string };
  colors: { name: string; hex: string; use: string }[];
  type: { name: string; use: string }[];
  art: string;
};

export type Academy = {
  headline: string;
  state: AppState;
  lines: [string, string, string];
};

export type Roadmap = {
  headline: string;
  note: string;
  now: { title: string; items: string[] };
  next: { title: string; items: string[] };
  later: { title: string; items: string[] };
};

export type Risks = {
  id: string;
  headline: string;
  intro: string;
  items: { risk: string; answer: string }[];
};

export type Ask = {
  id: string;
  headline: string;
  intro: string;
  items: { title: string; body: string }[];
  close: string;
};

export type UniverseWindow = {
  id: string;
  headline: string;
  line: string;
  expand: string;
  close: string;
  openLabel: string;
  link: string;
  /** Empty until convenium.at allows embedding; the section shows the link instead. */
  embedUrl: string;
};

export type Faq = {
  id: string;
  headline: string;
  items: { q: string; a: string }[];
};

export type Traction = {
  /** false until Rustam confirms; the page must not render this block while false. */
  confirmed: boolean;
  asOf: string;
  source: string;
  headline: string;
  items: { value: string; label: string }[];
};

export type About = {
  headline: string;
  name: string;
  role: string;
  paragraphs: string[];
  cofounder: { name: string; role: string; line: string };
};

export type Contact = {
  headline: string;
  line: string;
  /** Left empty on purpose: Rustam fills it in. */
  email: string;
  emailLabel: string;
  site: string;
  siteLabel: string;
};

export type Content = {
  meta: Meta;
  journey: Journey;
  summary: Summary;
  worlds: World[];
  idea: Idea;
  problem: Problem;
  market: Market;
  howItWorks: HowItWorks;
  ecosystem: { headline: string; line: string; apps: AppBlock[] };
  connect: Connect;
  agents: Agents;
  businessModel: BusinessModel;
  goToMarket: GoToMarket;
  whyUs: WhyUs;
  company: Company;
  showreel: Showreel;
  brand: Brand;
  academy: Academy;
  roadmap: Roadmap;
  risks: Risks;
  ask: Ask;
  universeWindow: UniverseWindow;
  faq: Faq;
  traction: Traction;
  about: About;
  contact: Contact;
};

/* ---------- Content ---------- */

export const content: Content = {
  meta: {
    title: "Convenium.World: One System. Many Realities.",
    description:
      "Convenium.World is one system for a small studio: a live team hub, local apps and AI agents that prepare the work while people decide. Built in Klagenfurt.",
  },

  journey: {
    cards: [
      { label: "Klagenfurt, 2026", title: "Convenium.World", line: "A studio and the system it runs on" },
      { label: "Our motto", title: "One System. Many Realities.", line: "One engine, many businesses" },
      {
        label: "What it is",
        title: "One system for a small team",
        line: "A live hub, apps around it, and AI agents that prepare the work while people decide.",
      },
    ],
    scrollCue: "Scroll to enter",
    skip: "Skip to the universe",
  },

  summary: {
    id: "summary",
    headline: "Convenium in one page",
    lead:
      "Convenium is a two-person web and marketing studio in Klagenfurt. It runs on its own system: a live team hub, apps around it, and AI agents that prepare the work while people decide.",
    rows: [
      {
        label: "What we do",
        body:
          "We build websites, search visibility and media for owner-run local businesses. Every site starts from the client's own Design DNA, is built in code, and belongs to the client.",
      },
      {
        label: "For whom",
        body:
          "First, owner-run Hair & Beauty businesses in Carinthia. Next, a few hotels. Other local trades follow only when the first one works.",
      },
      {
        label: "What exists today",
        body:
          "The team hub and its phone app are live at team.convenium.at. Marketing, Intake and the Design system run on our own computer. Our public website is convenium.at.",
      },
      {
        label: "Where we stand",
        body:
          "Pre-revenue as of 20 Oct 2026. Legal form, financial plan and market size are still open, and we say so.",
      },
      {
        label: "What we ask",
        body:
          "Advice on legal form and the financial plan, introductions to partners, first customers, and people who have built a business like this before.",
      },
    ],
    note: "Everything on this page is either live, labelled as a plan, or marked as open.",
  },

  worlds: [
    {
      id: "hub",
      name: "Hub",
      color: "#edebdd",
      emblem: "station",
      state: "Live",
      line: "The shell that connects every app.",
      panel:
        "Our team hub, live on its own server. Leads, tasks, visits, drafts and the agent workflow in one place, on desktop and phone.",
      href: "https://team.convenium.at",
      action: "Open the hub",
      screenshot: ["media/screens/hub/universe-real-overview.png"],
    },
    {
      id: "design",
      name: "Design",
      color: "#8fb8ec",
      emblem: "compass",
      state: "Runs on your computer",
      line: "The design system behind every build.",
      panel:
        "A gated design workflow with its own agents and skills. In our universe it leads to the Shipyard, where the ships are made. Our public website, convenium.at, shows what it produces.",
      href: "https://rustamg16.github.io/convenium-shipyard/",
      action: "Open the Shipyard",
      screenshot: ["media/systems/design/poster.jpg"],
    },
    {
      id: "marketing",
      name: "Marketing",
      color: "#d73b3e",
      emblem: "megaphone",
      state: "Runs on your computer",
      line: "Agent teams per business, in a 3D office.",
      panel:
        "The real Marketing app runs only on the owner's computer. This opens a public, read-only demo with sample data, so you can look around without touching real work.",
      href: "./marketing/",
      action: "Open the Marketing demo",
      screenshot: ["media/screens/marketing/final-fleet-1920.jpg"],
    },
    {
      id: "intake",
      name: "Intake",
      color: "#8fcf9e",
      emblem: "funnel",
      state: "Runs on your computer",
      line: "Links in, short knowledge cards out.",
      panel: "Runs on the owner's computer and has no public address. See it further down the page.",
      href: "#ecosystem-intake",
      action: "See Intake",
      screenshot: [],
    },
    {
      id: "mediastudio",
      name: "Video Studio",
      color: "#edb765",
      emblem: "aperture",
      state: "Coming soon",
      line: "Film and video production.",
      panel: "Video Studio is coming soon. Our films are already made in its project folders; the app itself is not open yet.",
      href: "#ecosystem-mediastudio",
      action: "See Video Studio",
      screenshot: [],
    },
    {
      id: "mobile",
      name: "Mobile app",
      // REVIEW: no registry colour or emblem for the phone app in readme; uses the hub's colour and an invented "phone" emblem.
      color: "#edebdd",
      emblem: "phone",
      state: "Live",
      line: "The hub in your pocket.",
      panel: "The installable phone version of the hub. Same data, same owner decisions, on the go.",
      href: "https://team.convenium.at/m/",
      action: "Open the phone app",
      screenshot: ["media/screens/mobile/home-390x844-dark.png"],
    },
    {
      id: "academy",
      name: "Academy",
      // REVIEW: no registry colour or emblem for Academy in readme; uses brand "paper" and an invented "cap" emblem.
      color: "#f5f3e8",
      emblem: "cap",
      state: "Coming soon",
      line: "Learning the digital world by doing.",
      panel: "Convenium.Academy is coming soon. It is a plan, so there is nothing to open yet.",
      href: null,
      action: null,
      screenshot: ["media/art/convenium-academy-1280.webp"],
    },
    {
      id: "station",
      name: "Convenium.World",
      // REVIEW: the centre station has no registry row; uses brand cherry and the 12-bar mark.
      color: "#810100",
      emblem: "mark",
      state: "Live",
      line: "The station in the middle: who we are.",
      panel: "The studio behind the system. Two founders in Klagenfurt, Austria.",
      href: "#about",
      action: "Meet the founder",
      screenshot: [],
    },
  ],

  idea: {
    headline: "The idea",
    problem: {
      title: "The problem",
      body:
        "When I visited hair and beauty salons in Klagenfurt and Vienna, many owners showed me their Google Maps listing or a booking platform page as their website. What their customers need was missing: a portfolio, real information, online booking. And a small studio that wants to help them has the same problem inside: too many tools, and AI work nobody can see or check.",
    },
    answer: {
      title: "Our answer",
      body:
        "One system. A live hub holds the shared work. Apps for marketing, design, intake and video sit around it. AI agents prepare the work, and people make every decision that matters. Nothing goes to a customer from an agent.",
    },
    audience: {
      title: "Who it is for",
      body:
        "Today: owner-run local businesses in Carinthia, starting with Hair & Beauty, plus a few hotels. Our plan for later: the same system for other small studios and their clients.",
    },
  },

  problem: {
    id: "problem",
    headline: "The problem, in detail",
    intro:
      "Small local businesses rent their online presence from platforms. Those platforms rank themselves, not the business. Many owners do not know what they are missing.",
    observations: [
      {
        title: "A listing is not a website",
        body:
          "On my visits to Hair & Beauty businesses in Klagenfurt and Vienna, owners showed me their Google Maps listing or their booking platform page as their website.",
      },
      {
        title: "They trust the platform",
        body:
          "They believe these pages bring them customers. The booking platform lists its paying partners and ranks well on Google, which makes that belief stronger.",
      },
      {
        title: "What customers need is missing",
        body:
          "A portfolio of the work, real information, online booking with visible availability, and someone who takes care of being found and winning new clients.",
      },
      {
        title: "Nobody explained it",
        body:
          "Most owners I met had never been shown what a website of their own does for them. They are craftspeople, not marketers.",
      },
    ],
    inside: {
      title: "The same problem inside a studio",
      body:
        "A small studio that wants to help them has its own problem: too many tools, and AI work nobody can see or check. You cannot tell who did what, with which tools, and whether anyone reviewed it.",
    },
    evidence:
      "These are my own observations from field visits. They are not yet logged as records. Logging every visit is part of our next step.",
  },

  market: {
    id: "market",
    headline: "The first market",
    intro:
      "We start small and local, on purpose. One trade in one region must work before we open the next one. Same engine, different market.",
    segments: [
      {
        title: "Hair & Beauty in Carinthia",
        body:
          "Owner-run salons in Klagenfurt and Carinthia are our first market. We reach them in person, and we know their problem from our own visits.",
        kind: "Fact",
      },
      {
        title: "Hotels",
        body: "We follow a few hotel leads in the region alongside Hair & Beauty.",
        kind: "Fact",
      },
      {
        title: "Other local trades",
        body:
          "Our website already names gastronomy, e-commerce, education, medical and tourism as next fields. Each one opens only when the one before it works and real demand exists.",
        kind: "Plan",
      },
      {
        title: "Other small studios",
        body:
          "Later, the same system for small digital studios and their clients: their teams, their AI helpers and their customers in one place.",
        kind: "Plan",
      },
    ],
    size: {
      title: "Market size",
      body:
        "We do not show a market size yet, because we have not sourced one. We will count it bottom-up from Statistik Austria and WKO member data, starting with the hairdressing and beauty businesses in Carinthia.",
    },
  },

  howItWorks: {
    id: "how-it-works",
    headline: "How it works",
    intro: "From the first visit to ongoing care, in six steps. Agents prepare. People decide and send. The hub records every step.",
    steps: [
      {
        title: "1. Visit",
        body:
          "We meet the owner in person or write a posted letter first, as Austrian rules for first contact require. We listen, look at what they use today, and log the visit in the hub.",
      },
      {
        title: "2. Brand DNA",
        body:
          "In a consultation we capture the business's identity: its Design DNA. This becomes the brief that every later step is checked against.",
      },
      {
        title: "3. Design",
        body:
          "We pick a starting point from our catalog and shape one direction from the Design DNA. An independent review checks it before the owner approves it.",
      },
      {
        title: "4. Build",
        body:
          "We build the site in code, phone first, with an approval at each step. Before handover it is tested and reviewed again by someone who did not build it.",
      },
      {
        title: "5. Launch and handover",
        body:
          "The site goes live only after the owner confirms it. The client receives the code, the design and the domain.",
      },
      {
        title: "6. Care",
        body:
          "After launch we plan to offer ongoing marketing care: content, search visibility and updates. This is a plan and is not priced yet.",
      },
    ],
    rule:
      "Behind every step, the hub runs a workflow from scout to deliver. Agents do the preparation; decisions such as approving an offer are owner gates shown as decision cards. Nothing is sent to a customer by an agent.",
  },

  ecosystem: {
    headline: "The ecosystem",
    line: "Seven parts, one system. In our universe each app is a ship, with its own colour, emblem and honest state.",
    apps: [
      {
        id: "hub",
        name: "Hub",
        color: "#edebdd",
        emblem: "station",
        headline: "The team hub, live today",
        body:
          "The hub is where our shared work lives: leads, deals, tasks, visits, drafts, the playbook and the agent workflow. It runs on our own server at team.convenium.at. Its Apps screen lists every product in the system.",
        facts: [
          "Work for the team, Life private per person",
          "Owner decisions shown as cards on desktop and phone",
          "Nightly encrypted backups, automatic deploy with rollback",
        ],
        state: "Live",
        screenshot: ["media/screens/hub/universe-real-overview.png"],
        href: "https://team.convenium.at",
        action: "Open the hub",
        detail: {
          what:
            "The hub is the shell of the whole system. It holds the shared work of the team and keeps the registry: the list of every app, with its state.",
          day:
            "In the morning an owner opens the hub and sees what waits for a decision: an offer to approve, a draft to check, a visit to follow up. After a salon visit, the visit is logged the same day. A Claude or ChatGPT chat can read and write the same data through our connector, with the owner's permission.",
          live: [
            "Work and Life areas, members and invites, the playbook",
            "Workflow board with owner gates as decision cards",
            "Assistant connector with its own sign-in, and a list of connected apps the owner can disconnect",
            "Nightly encrypted backups and automatic deploy with health check and rollback",
          ],
          planned: ["A shared team calendar", "One project list", "Push messages"],
          hub:
            "It is the hub. Every other app is a row in its registry. A local app connects with a token from the Apps screen and then shows Online or Offline here.",
        },
      },
      {
        id: "marketing",
        name: "Marketing",
        color: "#d73b3e",
        emblem: "megaphone",
        headline: "Agent teams for each business",
        body:
          "Marketing gives every business its own workspace, agent team and notes. The agents work in a 3D office: a ship with a crew. Approved results are pushed to the hub by hand. A public, read-only demo with sample data shows how it looks.",
        facts: [
          "The real app runs only on the owner's computer",
          "Agents run on the owner's own Claude subscription",
          "Pushing twice never creates anything twice",
        ],
        state: "Runs on your computer",
        screenshot: ["media/screens/marketing/final-fleet-1920.jpg"],
        href: "./marketing/",
        action: "Open the Marketing demo",
        detail: {
          what:
            "Marketing is where each client business gets its own workspace, its own agent team and its own notes, called its brain. The team is led by one orchestrator, the Captain.",
          day:
            "Each morning the Captain reads the board and looks for what is stale, wrong or missing. He posts at most three proposals and three questions. The owner approves or rejects them, and pushes approved results to the hub by hand.",
          live: [
            "The app with agent teams per business and the 3D office, on the owner's computer",
            "A public, read-only demo with sample data, linked from this page",
          ],
          planned: [
            "Pushes against the live hub are built but not yet proven",
            "Marketing reporting live to the hub",
          ],
          hub:
            "Registry row marketing. The owner's computer connects with a token and then shows Marketing as Online in the hub. Pushes go through the business connector, and each item carries a source mark, so pushing twice creates nothing twice.",
        },
      },
      {
        id: "design",
        name: "Design",
        color: "#8fb8ec",
        emblem: "compass",
        headline: "The design system behind every build",
        body:
          "Convenium.Design is a gated workflow that takes a business from its identity, its Brand DNA, to a checked, built product. A director keeps the brief; specialist agents each do one job. People approve at every gate. In our universe it leads to the Shipyard.",
        facts: [
          "7 agents and 101 skills (count of 20 Oct 2026)",
          "Independent review before every handoff",
          "Public repository, read locally by build sessions",
        ],
        state: "Runs on your computer",
        screenshot: ["media/systems/design/poster.jpg"],
        href: "https://rustamg16.github.io/convenium-shipyard/",
        action: "Open the Shipyard",
        detail: {
          what:
            "Design is the engine behind every site we build. It runs from Brand DNA to a brief, one direction, a design system with real numbers, the build, an independent review and the handover, with a gate where people approve at each stage.",
          day:
            "When a new site starts, a build session reads the design system from our own computer. The design director keeps the brief, and agents such as the brand strategist, the design engineer and the independent critic each do their part. Rustam approves at each gate.",
          live: [
            "The workflow with 7 agents, 101 skills and 4 design rules (count of 20 Oct 2026)",
            "A public repository, read locally; nothing to deploy",
            "Our website convenium.at, built with it",
          ],
          planned: [
            "A visual interface for the workflow, now in research",
            "Catalogs of designs per business type",
          ],
          hub:
            "Registry row design. It has no server of its own; build sessions read it locally, and in the universe it leads to the Shipyard.",
        },
      },
      {
        id: "intake",
        name: "Intake",
        color: "#8fcf9e",
        emblem: "funnel",
        headline: "From links to knowledge",
        body:
          "Intake turns video links into short knowledge cards. Each card gets a verdict: keep, maybe or drop. Once a month it proposes what is new in AI.",
        facts: [
          "Takes YouTube and Instagram links",
          "Keep, maybe or drop on every card",
          "Listed in the hub's app registry",
        ],
        state: "Runs on your computer",
        screenshot: [],
        href: null,
        action: null,
        detail: {
          what:
            "Intake keeps the team learning without drowning in links. It reads a video or article link and writes a short knowledge card with a verdict.",
          day:
            "A person saves a link on the phone with Capture. Later, Intake picks it up, writes the card and marks it keep, maybe or drop. Once a month it proposes what is new in AI.",
          live: ["The tool on the owner's computer"],
          planned: [
            "Its first pull requests are not merged yet",
            "Syncing cards with the live hub is built but not yet run",
          ],
          hub: "Registry row intake. It pulls saved links from the hub's private inbox and is meant to write cards back.",
        },
      },
      {
        id: "mediastudio",
        name: "Video Studio",
        color: "#edb765",
        emblem: "aperture",
        headline: "Film and video production",
        body:
          "Video Studio holds our film and video projects. Every project keeps its originals untouched and works on copies. The showreel on this page was made in its project folders. The app itself is coming soon.",
        facts: [
          "One folder per project, originals never overwritten",
          "FFmpeg, Remotion and Blender in the toolchain",
          "Coming soon as an app",
        ],
        state: "Coming soon",
        screenshot: [],
        href: null,
        action: null,
        detail: {
          what:
            "Video Studio is where films and videos are produced for us and, later, for clients. Each project has its own folder and never overwrites an original.",
          day:
            "A project starts as a folder with the source files. Editing and rendering work on copies, with FFmpeg, Remotion and Blender. The finished film goes into the showreel or to the client.",
          live: ["Project folders and the toolchain on the owner's computer"],
          planned: ["Video Studio as an app in the system", "A video-link tool through the connector"],
          hub: "Registry row mediastudio. It has no public address yet.",
        },
      },
      {
        id: "life",
        name: "Life",
        color: "#c8b68a",
        emblem: "sprout",
        headline: "Private, per person",
        body:
          "Life is the private area of the hub. Each person has their own. It is not shown here, because it is private.",
        facts: [
          "Private per person",
          "Privacy enforced by the database",
          "Not even an owner can read another person's Life",
        ],
        state: "Live",
        screenshot: [],
        href: null,
        action: null,
        detail: {
          what: "Life is the private area of the hub, one per person.",
          day: "Each person uses it for themselves. We do not show it, because it is private.",
          live: ["A private area per person, inside the hub"],
          planned: [],
          hub: "Registry row life. It lives inside the hub, separate from shared Work.",
        },
      },
      {
        id: "mobile",
        name: "Mobile app",
        color: "#edebdd",
        emblem: "phone",
        headline: "The hub on the phone",
        body:
          "The phone app is an installable version of the hub at team.convenium.at/m/. It shows the same data and the same decision cards, so an owner can approve work away from the desk.",
        facts: [
          "Installable from the browser",
          "Same account and data as the desktop hub",
          "A test on a real iPhone is still open",
        ],
        state: "Live",
        screenshot: ["media/screens/mobile/home-390x844-dark.png"],
        href: "https://team.convenium.at/m/",
        action: "Open the phone app",
        detail: {
          what: "The phone app is the hub in your pocket: same account, same data, same decisions.",
          day:
            "Between visits, an owner checks the phone, approves a waiting decision, logs the visit just made, and saves a useful link with Capture.",
          live: ["Installable phone app at team.convenium.at/m/", "Decision cards and Capture for saving links"],
          planned: [
            "A test on a real iPhone",
            "A chat in the phone app answered through an API, the one planned exception to our no-model-on-the-server rule",
            "Push messages",
          ],
          hub: "It is served by the hub's own server and uses the same data. Nothing to install from an app store.",
        },
      },
    ],
  },

  connect: {
    headline: "How it connects",
    nodes: [
      { id: "registry", label: "Hub registry", line: "The list of every app, at the centre." },
      { id: "apps", label: "Apps", line: "Marketing, Design, Intake, Video Studio and the phone app around it." },
      { id: "computer", label: "Owner's computer", line: "Runs the local apps and reports to the hub once connected." },
      { id: "assistants", label: "Assistants", line: "Claude or ChatGPT chats reach the hub through our connector." },
      { id: "people", label: "Owners", line: "Approve requests, offers and changes in the hub." },
    ],
    paragraph:
      "The hub keeps a registry of every app. Local apps run on the owner's computer, which connects to the hub with a token from the Apps screen. Assistants sign in through the connector and read or write hub data with the owner's permission. A new feature or app starts as a request in the hub; an owner approves it, it is built, tried as a trial, then made the default. No AI model runs on our server: the thinking happens in the owner's own Claude or ChatGPT subscription.",
  },

  agents: {
    headline: "A team of agents for each department",
    intro:
      "Each department gets one orchestrator. Its team is a library of skills it opens as needed, not a crowd of separate bots. Marketing is the first.",
    example: {
      name: "The Captain",
      department: "Marketing",
      lines: [
        "Every morning he reads the board and looks for what is stale, wrong or missing.",
        "He labels every claim: Observed, Client statement, Hypothesis or Proposed experiment.",
        "He posts at most three proposals and three questions, then stops.",
      ],
    },
    rules: [
      "Agents propose. Owners decide.",
      "Agents draft. People send.",
      "No invented prices, clients or results.",
    ],
    note: "In Austria, first contact is a visit or a posted letter. The Captain knows that rule.",
  },

  businessModel: {
    id: "business-model",
    headline: "How we make money",
    intro:
      "Today we earn from client projects. Each project also improves the system and gives it reusable parts. Later income streams are plans, and we label them so.",
    streams: [
      {
        title: "Project fees",
        body: "Websites, search visibility and media for small businesses, one trade at a time. This is how we earn now.",
        kind: "Fact",
      },
      {
        title: "Monthly care",
        body: "Ongoing content and marketing work for clients after launch. Not priced yet.",
        kind: "Plan",
      },
      {
        title: "Automation projects",
        body: "Automation, workflow, CRM and dashboard work for owners who run several businesses or one large one. Not priced yet.",
        kind: "Plan",
      },
      {
        title: "The system as a platform",
        body: "Subscriptions for small studios that use our system with their own teams and clients. Not priced yet.",
        kind: "Plan",
      },
    ],
    pricing:
      "We have fixed packages for Hair & Beauty clients. Prices are never shown here or in a first contact; we quote them in person after a consultation.",
    open:
      "Still open: regular prices beyond the launch packages, and the real cost of delivering one site. We will measure that cost on our first paid projects.",
  },

  goToMarket: {
    id: "go-to-market",
    headline: "How we win customers",
    intro: "Personal first. Every channel below is marked as something we do today or a plan.",
    channels: [
      {
        title: "Visits and posted letters",
        body:
          "We walk in with a short script, show a demo on the phone, agree one next step and log it the same day. Where a visit is not possible, we send a posted letter.",
        kind: "Fact",
      },
      {
        title: "A launch offer",
        body: "A launch offer for our first Hair & Beauty customers is the entry door, explained in person.",
        kind: "Fact",
      },
      {
        title: "Proof from every delivery",
        body: "Each finished project becomes a case study and a portfolio entry that the next owner can see.",
        kind: "Plan",
      },
      {
        title: "A catalog to pick from",
        body: "Owners choose a starting design from a catalog per business type instead of imagining one.",
        kind: "Plan",
      },
      {
        title: "Content and search",
        body:
          "German pages for searches such as web design in Klagenfurt or a website for a hairdresser, and our own content accounts, always clearly marked as ours.",
        kind: "Plan",
      },
      {
        title: "Partners",
        body: "The WKO, build! Gründerzentrum and the University of Klagenfurt as partners.",
        kind: "Plan",
      },
    ],
    rule:
      "In Austria, advertising email and advertising calls need prior consent. So our first contact is always a visit or a posted letter. Agents prepare drafts; people send.",
  },

  whyUs: {
    id: "why-us",
    headline: "What is different",
    intro: "Not a template and not a platform listing. A system built for one studio, open about how it works.",
    points: [
      {
        title: "Own Design DNA per client",
        body: "Every site starts from the client's own identity, not from a template everyone else uses.",
      },
      {
        title: "The client owns the code",
        body: "At handover the client gets the code, the design and the domain. Their presence is no longer rented from a platform.",
      },
      {
        title: "Agents with human gates",
        body: "Agents prepare the work. People approve every important step, and nothing reaches a customer from an agent.",
      },
      {
        title: "No model on our server",
        body:
          "Our server never calls an AI model. The thinking happens in the owner's own Claude or ChatGPT subscription, so our running cost does not grow with AI use.",
      },
      {
        title: "Everything recorded",
        body:
          "The hub records every lead, visit, draft and decision. Agents claim and report each workflow step, and owner decisions are kept as gates.",
      },
      {
        title: "Independent review",
        body: "Before any handover, work is reviewed by an agent that did not build it, then approved by a person.",
      },
    ],
  },

  company: {
    id: "company",
    headline: "The company",
    facts: [
      { label: "Where", value: "Klagenfurt, Carinthia, Austria", kind: "Fact" },
      { label: "Started", value: "In its founding phase in 2026", kind: "Fact" },
      {
        label: "Legal form",
        value:
          "Open. The options are a sole trader (e.U.), a GmbH or a FlexCo. We are settling it with the WKO Gründerservice; nothing binding is signed before that.",
        kind: "Open",
      },
      { label: "Stage", value: "Pre-revenue, as of 20 Oct 2026", kind: "Fact" },
      { label: "Team", value: "Two founders, both owners", kind: "Fact" },
      { label: "Financial plan", value: "Open; we are building it with the WKO tools", kind: "Open" },
    ],
    team: [
      {
        name: "Rustam",
        role: "Founder, Design + Engineering",
        does: "Designs and builds the system: the hub and its server, the phone app, the Marketing app and Convenium.Design. Visits clients and runs the builds.",
      },
      {
        name: "Marija",
        role: "Co-founder, Communication + Direction",
        does: "Leads communication and direction for the studio.",
      },
    ],
    note: "Hours and long-term commitments beyond the two founders are not settled, so we name no one else.",
  },

  showreel: {
    headline: "Showreel",
    line: "Films made with the system.",
    items: [
      { id: "by-hand", title: "By Hand", caption: "Our main film, a 33-second cut.", src: "media/showreel/by-hand.mp4", poster: "media/showreel/by-hand.jpg" },
      { id: "teaser", title: "Teaser reel", caption: "A short reel of our work.", src: "media/showreel/teaser.mp4", poster: "media/showreel/teaser.jpg" },
      { id: "system-films", title: "System films", caption: "One short loop per part of the system.", src: "media/systems/hub/film.mp4", poster: "media/systems/hub/poster.jpg" },
    ],
  },

  brand: {
    headline: "Brand",
    line: "Quiet surfaces, one strong accent, one mark.",
    mark: {
      title: "The 12-bar mark",
      body: "Twelve horizontal bars, growing in height, next to the wordmark.",
    },
    colors: [
      { name: "Noir", hex: "#1B1717", use: "Ground" },
      { name: "Cotton", hex: "#EDEBDD", use: "Text and surfaces" },
      { name: "Paper", hex: "#F5F3E8", use: "Light surfaces" },
      { name: "Cherry", hex: "#810100", use: "Restrained accent" },
    ],
    type: [
      { name: "Archivo", use: "Display" },
      { name: "Newsreader", use: "Editorial accents" },
      { name: "Inter", use: "Interface and supporting text" },
    ],
    art: "Each part of the system has its own colour and emblem, so you always know where you are.",
  },

  academy: {
    headline: "Convenium.Academy",
    state: "Coming soon",
    lines: [
      "A planned way to learn the digital world by doing real tasks in our system.",
      "Game-like tutorials and a personal teaching agent that adapts to your progress.",
      "Every lesson in more than one form: text, picture, sound and practice.",
    ],
  },

  roadmap: {
    headline: "Where we are, what is next",
    note: "Next and later are plans, not promises. Each step opens when the one before it works.",
    now: {
      title: "Live today",
      items: [
        "The team hub and its phone app run at team.convenium.at.",
        "Claude and ChatGPT chats reach the hub through our own connector.",
        "The workflow board shows every owner decision as a card.",
        "Marketing, Intake and Design run on the owner's computer.",
      ],
    },
    next: {
      title: "Next",
      items: [
        "Marketing reports live to the hub.",
        "The team gets a shared calendar.",
        "Every department gets its own agent team.",
        "We win our first paying Hair & Beauty customers and write one measured case study.",
      ],
    },
    later: {
      title: "Later",
      items: [
        "Other small studios use the system as a platform.",
        "Convenium.Academy and Video Studio open.",
        "A community of creators takes tasks by level.",
      ],
    },
  },

  risks: {
    id: "risks",
    headline: "Risks, and our answer",
    intro: "We would rather name the risks ourselves.",
    items: [
      {
        risk: "No revenue yet. There is no measured result so far.",
        answer: "Our next milestone is the first paying Hair & Beauty customers and one measured case study.",
      },
      {
        risk: "Too much at once. The plan has many parts for a very small team.",
        answer: "Each phase opens only when the one before it works. Today only the studio, Design and Marketing are active.",
      },
      {
        risk: "One key person. Rustam builds almost everything.",
        answer: "The Design system documents how the work is done, so others can follow it. A community of creators is planned for later.",
      },
      {
        risk: "Dependence on AI providers. They can change prices and terms.",
        answer: "No model runs on our server, prompts are kept provider-neutral, the outputs belong to us and our clients, and the work is tested.",
      },
      {
        risk: "Client data. Holding customer data brings duties under the GDPR.",
        answer: "Data is protected row by row in the database. Data processing agreements and EU hosting are part of the plan.",
      },
    ],
  },

  ask: {
    id: "ask",
    headline: "What we are looking for",
    intro: "We are not asking for a sum today. We are asking for help with the next concrete steps.",
    items: [
      {
        title: "Advice on legal form",
        body: "Which form fits us: sole trader, GmbH or FlexCo. We are settling this with the WKO Gründerservice.",
      },
      {
        title: "Advice on the financial plan and support",
        body: "Help with our capital need, profit outlook and cash plan, and which support programmes fit a studio like ours.",
      },
      {
        title: "Partners",
        body: "Contacts at the WKO, build! Gründerzentrum and the University of Klagenfurt.",
      },
      {
        title: "First customers",
        body: "Introductions to owner-run Hair & Beauty businesses and hotels in Carinthia.",
      },
      {
        title: "Mentors and pilot studios",
        body: "People who have built a studio or a platform, and small studios or freelancers willing to try our system.",
      },
    ],
    close: "If one of these fits you, talk to us after the session or write to us.",
  },

  universeWindow: {
    id: "universe-window",
    headline: "Step into the Convenium universe",
    line: "Every app is a ship in one universe. Look around here, or open the full universe on our website.",
    expand: "Expand",
    close: "Close",
    openLabel: "Open on convenium.at",
    link: "https://convenium.at/universe/",
    embedUrl: "",
  },

  faq: {
    id: "faq",
    headline: "Questions we hear",
    items: [
      {
        q: "Do you have revenue?",
        a: "Not yet. We were pre-revenue as of 20 Oct 2026. Our next milestone is our first paying Hair & Beauty customers and one measured case study.",
      },
      {
        q: "What is your legal form?",
        a: "It is still open. We are deciding with the WKO Gründerservice between a sole trader, a GmbH and a FlexCo. Nothing binding is signed before that.",
      },
      {
        q: "How big is your market?",
        a: "We have not sourced a number yet, so we do not show one. We will count it bottom-up from Statistik Austria and WKO member data, starting with salons in Carinthia.",
      },
      {
        q: "What do your websites cost?",
        a: "We have packages for Hair & Beauty clients. We quote prices in person after a consultation, never in public or in a first contact.",
      },
      {
        q: "Does AI send anything to customers?",
        a: "No. Agents prepare drafts and proposals. A person approves and sends. That is a fixed rule in our workflow.",
      },
      {
        q: "Why no AI model on your server?",
        a: "Our server never calls a model. The thinking happens in our own Claude or ChatGPT subscription through our connector. That keeps the server simple and our running cost flat. One exception is planned: a chat in the phone app answered through an API.",
      },
      {
        q: "Who owns the website after launch?",
        a: "The client. At handover they receive the code, the design and the domain.",
      },
      {
        q: "Who is on the team?",
        a: "Two founders: Rustam, who designs and builds the system, and Marija, who leads communication and direction.",
      },
    ],
  },

  traction: {
    confirmed: false,
    asOf: "20 Oct 2026",
    source: "masterplan §1 and §15 [F]; not confirmed by Rustam for the talk",
    headline: "So far",
    items: [
      { value: "1", label: "commissioned project delivered" },
      { value: "10", label: "concept builds" },
      { value: "101", label: "skills in the design system" },
    ],
  },

  about: {
    headline: "About me",
    name: "Rustam",
    role: "Founder, Design + Engineering",
    paragraphs: [
      "I am Rustam, based in Klagenfurt. I hold a bachelor's in Information Technologies and I am finishing a master's in Game Studies & Engineering at the University of Klagenfurt.",
      "Before Convenium I worked at Infineon in digitalisation and quality-management engineering. Then I went independent.",
      "I designed and built the system on this page: the hub and its server, the phone app, the Marketing app and Convenium.Design. Quality is still part of my job. Nothing ships before it is tested.",
    ],
    cofounder: {
      name: "Marija",
      role: "Co-founder, Communication + Direction",
      line: "Marija co-founded Convenium with me and leads communication and direction.",
    },
  },

  contact: {
    headline: "Let's talk",
    line: "Questions, partnerships or a visit to the hub: write to us.",
    email: "",
    emailLabel: "Email us",
    site: "https://convenium.at",
    siteLabel: "convenium.at",
  },
};

export default content;
