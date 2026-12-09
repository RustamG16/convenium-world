import { useGSAP } from "@gsap/react";
import { gsap } from "./gsap";
import { MOTION } from "./motion";

/** One load timeline for the hero: eyebrow, title lines, line, buttons, stage. Transform and opacity only. */
export function HeroMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(`(prefers-reduced-motion: no-preference)`, () => {
      const q = (k: string) => gsap.utils.toArray<HTMLElement>(`[data-hero="${k}"]`);
      const tl = gsap.timeline({ defaults: { ease: MOTION.ease, duration: MOTION.enter } });
      tl.from(q("eyebrow"), { opacity: 0, y: 12 })
        .from(q("title"), { opacity: 0, y: 36, stagger: MOTION.stagger }, "-=0.45")
        .from(q("line"), { opacity: 0, y: 16 }, "-=0.4")
        .from(q("actions"), { opacity: 0, y: 16 }, "-=0.45")
        .from(q("stage"), { opacity: 0, scale: 0.97, duration: MOTION.media }, 0.1);
    });
    return () => mm.revert();
  }, []);
  return null;
}

