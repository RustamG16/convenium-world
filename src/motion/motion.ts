/** One motion vocabulary, ported from the convenium.at website repo. */
export const MOTION = {
  enter: 0.62,
  media: 0.78,
  enterPhone: 0.32,
  exit: 0.24,
  ease: "expo.out",
  easeInOut: "power2.inOut",
  stagger: 0.07,
  yBlock: 24,
  yBlockMobile: 12,
  yPercentLine: 110,
  start: "top 85%",
} as const;

export const BP = { sm: 640, md: 960, lg: 1200 } as const;

export const MQ = {
  desktopMotion: `(min-width: ${BP.md}px) and (prefers-reduced-motion: no-preference)`,
  mobileMotion: `(max-width: ${BP.md - 1}px) and (prefers-reduced-motion: no-preference)`,
  reduced: "(prefers-reduced-motion: reduce)",
} as const;
