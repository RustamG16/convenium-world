/**
 * Convenium.World portfolio: every text on the page. Components only render this file.
 * Written 8 Dec 2026 for the WKO talk on 9 Dec 2026. English only.
 *
 * sources (every claim traces to one of these; "context" overrides "masterplan" where they differ):
 *   plan        = C:\Users\marij\.claude\plans\c-users-marij-projects-hub-imp-encapsulated-bengio-of-bc862160-6443-47b1-8886-0d5a786b8fd8.md (Part 1)
 *   context     = C:\Users\marij\Projects\Convenium.World\CONVENIUM-CONTEXT.md (state as of 8 Dec 2026)
 *   readme      = C:\Users\marij\Projects\Convenium.World\README.md (registry slugs, colours, emblems, orchestrators)
 *   glance      = C:\Users\marij\Projects\convenium-hq\knowledge\guides\19-convenium-at-a-glance.md
 *   masterplan  = C:\Users\marij\Projects\ArkhEthos\docs\CONVENIUM-MASTERPLAN.md (Oct 2026; only [F] used as fact, [P] as plans)
 *   brand       = C:\Users\marij\Projects\convenium-hq\knowledge\brand\README.md
 *   site        = C:\Users\marij\OneDrive\Desktop\Convenium\content\site.ts, about.ts, universe.ts
 *   captain     = C:\Users\marij\Projects\Hub_improvement\orchestrators\marketing-captain.md
 *
 *   meta        : masterplan header (motto), context §1
 *   journey     : masterplan header (motto "One System. Many Realities."), context §1
 *   worlds      : plan (worlds table), readme (colours, emblems), context §2 and §4 (states)
 *   idea        : masterplan §1, §2, §5.1 ([O], framed as Rustam's own observation), context §1 and §4 (business position)
 *   ecosystem   : context §2, §3, §4; glance §2 to §4; readme; masterplan §7.1 ([F] counts, 20 Oct 2026); plan Part 4 (Media Studio tools)
 *   connect     : readme (registry, request flow), context §3, plan Part 1 §4 and Part 2 (engine, "Connect this computer")
 *   agents      : readme (department orchestrators), captain, context §3 (workflow gates), masterplan §7.1 (Design agents)
 *   showreel    : plan Part 1 §6 and Part 4
 *   brand       : brand, plan (stack: fonts)
 *   academy     : masterplan §4 table and §7.7 (all [P]); plan (no "learning styles" claim)
 *   roadmap     : context §4 (live, planned), masterplan §10 ([P] phases)
 *   traction    : masterplan §1 and §15 ([F] as of 20 Oct 2026); NOT confirmed by Rustam (plan, open points)
 *   about       : site/about.ts (Rustam bio, roles), masterplan §3 ([F] profile), context §1
 *   contact     : site/site.ts (url); email left empty for Rustam to fill
 */

/* ---------- Types ---------- */

/** The only state labels the page may show. */
export type AppState = "Live" | "Runs on your computer" | "In build" | "Coming soon";

export type Meta = { title: string; description: string };

export type Journey = {
  cards: { label: string; title: string; line: string }[];
  scrollCue: string;
  skip: string;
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
  worlds: World[];
  idea: Idea;
  ecosystem: { headline: string; line: string; apps: AppBlock[] };
  connect: Connect;
  agents: Agents;
  showreel: Showreel;
  brand: Brand;
  academy: Academy;
  roadmap: Roadmap;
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
        "A gated design workflow with its own agents and skills. Our public website, convenium.at, shows what it produces.",
      href: "https://convenium.at",
      action: "Open convenium.at",
      screenshot: ["media/systems/design/poster.jpg"],
    },
    {
      id: "marketing",
      name: "Marketing",
      color: "#d73b3e",
      emblem: "megaphone",
      state: "Runs on your computer",
      line: "Agent teams per business, in a 3D office.",
      panel: "Runs on the owner's computer and has no public address. See it further down the page.",
      href: "#ecosystem-marketing",
      action: "See Marketing",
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
      name: "Media Studio",
      color: "#edb765",
      emblem: "aperture",
      state: "Runs on your computer",
      line: "Film and video production.",
      panel: "Runs on the owner's computer and has no public address. See it further down the page.",
      href: "#ecosystem-mediastudio",
      action: "See Media Studio",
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
      panel: "Convenium.Academy is planned. Nothing to open yet.",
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
        "One system. A live hub holds the shared work. Apps for marketing, design, intake and media sit around it. AI agents prepare the work, and people make every decision that matters. Nothing goes to a customer from an agent.",
    },
    audience: {
      title: "Who it is for",
      body:
        "Today: owner-run local businesses in Carinthia, starting with Hair & Beauty, plus a few hotels. Our plan for later: the same system for other small studios and their clients.",
    },
  },

  ecosystem: {
    headline: "The ecosystem",
    line: "Seven parts, one system. Each has its own colour, emblem and honest state.",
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
      },
      {
        id: "marketing",
        name: "Marketing",
        color: "#d73b3e",
        emblem: "megaphone",
        headline: "Agent teams for each business",
        body:
          "Marketing gives every business its own workspace, agent team and notes. The agents work in a 3D office: a ship with a crew. Approved results are pushed to the hub by hand.",
        facts: [
          "Runs only on the owner's computer, never public",
          "Agents run on the owner's own Claude subscription",
          "Pushing twice never creates anything twice",
        ],
        state: "Runs on your computer",
        screenshot: ["media/screens/marketing/final-fleet-1920.jpg"],
        href: null,
      },
      {
        id: "design",
        name: "Design",
        color: "#8fb8ec",
        emblem: "compass",
        headline: "The design system behind every build",
        body:
          "Convenium.Design is a gated workflow that takes a business from its identity, its Brand DNA, to a checked, built product. A director keeps the brief; specialist agents each do one job. People approve at every gate.",
        facts: [
          "7 agents and 101 skills (count of 20 Oct 2026)",
          "Independent review before every handoff",
          "Public repository, read locally by build sessions",
        ],
        state: "Runs on your computer",
        screenshot: ["media/systems/design/poster.jpg"],
        href: "https://convenium.at",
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
      },
      {
        id: "mediastudio",
        name: "Media Studio",
        color: "#edb765",
        emblem: "aperture",
        headline: "Film and video production",
        body:
          "Media Studio holds our film and video projects. Every project keeps its originals untouched and works on copies. The showreel on this page comes from here.",
        facts: [
          "One folder per project, originals never overwritten",
          "FFmpeg, Remotion and Blender in the toolchain",
          "Runs on the owner's computer",
        ],
        state: "Runs on your computer",
        screenshot: [],
        href: null,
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
      },
    ],
  },

  connect: {
    headline: "How it connects",
    nodes: [
      { id: "registry", label: "Hub registry", line: "The list of every app, at the centre." },
      { id: "apps", label: "Apps", line: "Marketing, Design, Intake, Media Studio and the phone app around it." },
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
        "Team hub and phone app at team.convenium.at",
        "Assistant connector for Claude and ChatGPT",
        "Workflow board with owner decisions",
        "Marketing, Intake, Design and Media Studio on the owner's computer",
      ],
    },
    next: {
      title: "Next",
      items: [
        "Marketing reporting live to the hub",
        "A shared team calendar",
        "An agent team for every department",
        "First paying Hair & Beauty customers",
      ],
    },
    later: {
      title: "Later",
      items: [
        "The system as a platform for other small studios",
        "Convenium.Academy",
        "A community of creators who take tasks by level",
      ],
    },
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
