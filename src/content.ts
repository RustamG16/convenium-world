/** All page text and links. Components only render this. */
export type AppState = "Live" | "Live demo" | "Live (sign-in)" | "Coming soon";
export type EmblemName = "design" | "megaphone" | "aperture" | "station" | "cap";

const universeUrl = "https://convenium.at/universe/";

/** Videos the owner drops into public/media/ai-content/. Empty folder: the section renders nothing. */
const aiVideos = Object.keys(import.meta.glob("/public/media/ai-content/*.{mp4,webm}")).map(
  (p) => `./media/ai-content/${p.split("/").pop()}`,
);

export const content = {
  meta: { title: "Convenium.World: One system. Many realities.", description: "Convenium is five connected systems that build, market and run a business online." },
  nav: {
    links: [
      { label: "Systems", href: "#systems" },
      { label: "Examples", href: "#examples" },
      { label: "How it works", href: "#how" },
      { label: "Universe", href: "#universe" },
    ],
    cta: { label: "Open the hub", href: "https://team.convenium.at" },
  },
  hero: {
    eyebrow: "Convenium.World",
    title: ["One system.", "Many realities."],
    line: "Convenium is five connected systems that build, market and run a business online: websites and apps, 3D worlds and agent teams, media, one hub to control it all, and a place to learn.",
    primary: { label: "See the examples", href: "#examples" },
    secondary: { label: "Open the universe", href: universeUrl },
    backdrop: "./media/art/gen/hero-dusk.jpg",
  },
  systems: {
    eyebrow: "The five systems",
    title: "Five systems, one product family",
    line: "Use one on its own, or combine them into a package.",
    items: [
      { name: "Convenium.Design", cover: "./media/art/gen/cover-design.jpg", icon: "./media/art/gen/icon-design.jpg", emblem: "design", color: "#8fb8ec", line: "Builds websites and apps, custom-coded.", state: "Live", action: "Open the Shipyard", href: "https://rustamg16.github.io/convenium-shipyard/" },
      { name: "Convenium.Marketing", cover: "./media/art/gen/cover-marketing.jpg", icon: "./media/art/gen/icon-marketing.jpg", emblem: "megaphone", color: "#d73b3e", line: "Builds 3D worlds, ecosystems and agent teams for a business.", state: "Live demo", action: "Open the demo", href: "./marketing/" },
      { name: "Convenium.Media", cover: "./media/art/gen/cover-media.jpg", icon: "./media/art/gen/icon-media.jpg", emblem: "aperture", color: "#edb765", line: "Generates images, video, mascots and brand assets.", state: "Coming soon" },
      { name: "Convenium.Hub", cover: "./media/art/gen/cover-hub.jpg", icon: "./media/art/gen/icon-hub.jpg", emblem: "station", color: "#edebdd", line: "The place to control everything.", state: "Live (sign-in)", action: "Open the hub", href: "https://team.convenium.at" },
      { name: "Convenium.Academy", cover: "./media/art/gen/cover-academy.jpg", icon: "./media/art/gen/icon-academy.jpg", emblem: "cap", color: "#c8b68a", line: "Where people learn.", state: "Coming soon" },
    ] as { name: string; cover: string; icon: string; emblem: EmblemName; color: string; line: string; state: AppState; action?: string; href?: string }[],
  },
  packages: {
    eyebrow: "Packages",
    title: "Products are combinations",
    line: "A customer picks what they need. App inside app inside app.",
    name: "The mascot brand",
    steps: [
      { system: "Convenium.Media", emblem: "aperture", color: "#edb765", text: "generates the mascot" },
      { system: "Convenium.Design", emblem: "design", color: "#8fb8ec", text: "builds the website or app with the mascot in it, and as the chatbot" },
      { system: "Convenium.Marketing", emblem: "megaphone", color: "#d73b3e", text: "builds the world and the strategy around it" },
      { system: "Convenium.Hub", emblem: "station", color: "#edebdd", text: "controls it" },
    ] as { system: string; emblem: EmblemName; color: string; text: string }[],
    note: "One cartoon, animated style. Mascots live together in one Convenium universe.",
    typesLabel: "Pillar by pillar",
    art: "./media/art/gen/mascots-trio.jpg",
    firstType: { name: "Hair & Beauty", chip: "First", image: "./media/art/gen/mascot-salon.jpg" },
    nextType: "Next type",
    nextCount: 3,
    typesLine: "Each business type gets its own package: its landing page, features, marketing strategy and AI workflows.",
  },
  marquee: [
    "./media/art/gen/out-posters.jpg", "./media/art/gen/cover-design.jpg", "./media/art/gen/universe-toy.jpg", "./media/art/gen/out-cafe.jpg", "./media/art/gen/cover-marketing.jpg",
    "./media/art/gen/mascots-trio.jpg", "./media/art/gen/out-builder.jpg", "./media/art/gen/cover-media.jpg", "./media/art/gen/mascot-salon.jpg", "./media/art/gen/cover-hub.jpg", "./media/art/gen/cover-academy.jpg",
  ],
  examples: {
    eyebrow: "Examples",
    title: "Mascot websites, live",
    action: "Open the site",
    items: [
      { name: "Rayda", chip: "Concept", href: "https://rustamg16.github.io/rayda-concept/", image: "./media/screens/rayda.jpg", host: "rustamg16.github.io/rayda-concept" },
      { name: "HomeRizz", chip: "First customer project, in progress", href: "https://rustamg16.github.io/homerizz/", image: "./media/screens/homerizz.jpg", host: "rustamg16.github.io/homerizz" },
      { name: "Uske", chip: "Concept", href: "https://rustamg16.github.io/uske/", image: "./media/screens/uske.jpg", host: "rustamg16.github.io/uske" },
    ],
  },
  ecosystem: {
    eyebrow: "A customer's ecosystem",
    title: "One business, its own team and hub",
    action: "Open",
    items: [
      { name: "3D team", line: "The agent team of HomeRizz, as a 3D crew.", href: "https://rustamg16.github.io/homerizz/team/", image: "./media/screens/homerizz-team.jpg", host: "homerizz/team" },
      { name: "Hub", line: "The place where HomeRizz is run.", href: "https://rustamg16.github.io/homerizz/hub", image: "./media/screens/homerizz-hub.jpg", host: "homerizz/hub" },
    ],
  },
  aiContent: { eyebrow: "AI content", title: "Made with Convenium.Media", videos: aiVideos },
  how: {
    eyebrow: "How it works",
    title: "Planned in a chat, approved in the hub, built locally",
    steps: [
      { name: "Plan", text: "Plan a tool or feature in any chat, ChatGPT or Claude, connected to the hub through MCP.", icon: "chat" },
      { name: "Request", text: "The request lands in the hub.", icon: "inbox" },
      { name: "Approve", text: "The owner approves it.", icon: "check" },
      { name: "Build", text: "It is built locally on the owner's computer, on a subscription, and published back to the hub.", icon: "hammer" },
    ] as { name: string; text: string; icon: "chat" | "inbox" | "check" | "hammer" }[],
    chips: ["No API cost", "Approval on every build and run"],
    mockRequest: "New feature request",
    mockApprove: "Approve",
    architectureUrl: "",
    architectureLabel: "Architecture diagram",
  },
  universe: {
    eyebrow: "The universe",
    title: "Where the mascots live",
    line: "The Convenium universe lives on convenium.at.",
    action: "Open the universe",
    href: universeUrl,
    host: "convenium.at/universe",
    image: "./media/screens/universe.jpg",
    universeEmbedUrl: "",
  },
  why: {
    eyebrow: "Why it matters",
    title: "You own everything",
    line: "Code, design and domain belong to the customer. Custom-coded, not a template build.",
    ownership: [
      { icon: "key", label: "Code, design, domain" },
      { icon: "code", label: "Custom-coded" },
    ] as { icon: "key" | "code"; label: string }[],
    whereLabel: "Where it goes",
    blocks: [
      { icon: "ship", name: "Shipyard", text: "An open place to share AI workflow systems and skills." },
      { icon: "network", name: "Customer ecosystems", text: "Create, change or copy workflows for each business." },
      { icon: "sparkles", name: "Mascot universe", text: "Stories and collaborations between brands, and one view to run several businesses with their CRMs." },
    ] as { icon: "ship" | "network" | "sparkles"; name: string; text: string }[],
  },
  founders: {
    eyebrow: "Founders",
    title: "Rustam and Marija",
    line: "Two founders build and run Convenium.",
    people: [
      { name: "Rustam", image: "./media/people/rustam-portrait.webp" },
      { name: "Marija", image: "./media/people/marija-portrait.webp" },
    ],
    contact: { label: "convenium.at", href: "https://convenium.at" },
  },
  founderIcon: "./media/art/gen/icon-hub.jpg",
  footer: { wordmark: "CONVENIUM", text: "Convenium.World" },
};
