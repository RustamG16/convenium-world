/** Interface chrome that is not page copy. Everything the audience reads lives in content.ts. */
export const ui = {
  open: "Open",
  close: "Close",
  more: "More",
  less: "Less",
  skipFallback: "Skip to the universe",
  worldsAria: "The worlds of Convenium",
  detailsAria: (name: string) => `${name} details`,
  universeAria: "Convenium universe",
  windowAria: "Convenium universe, interactive",
  sectionsAria: "Sections",
  fullscreenHint: "F",
  risk: "Risk",
  answer: "Our answer",
  detail: {
    what: "What it is",
    day: "A normal day",
    live: "Live today",
    planned: "Planned",
    hub: "How it meets the hub",
  },
  kind: { Fact: "Fact", Observation: "Observation", Plan: "Plan", Open: "Open" },
};
