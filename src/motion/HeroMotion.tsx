import { useGSAP } from "@gsap/react";
import { gsap } from "./gsap";
import { MOTION } from "./motion";

/** One load timeline for the hero: backdrop settle, masked title lines, copy, buttons, system chips, canvas. Transform and opacity only. */
export function HeroMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(`(prefers-reduced-motion: no-preference)`, () => {
      const q = (k: string) => gsap.utils.toArray<HTMLElement>(`[data-hero="${k}"]`);
      gsap.fromTo(q("backdrop"), { scale: 1.06 }, { scale: 1, duration: 2.4, ease: "power2.out" });
      const tl = gsap.timeline({ defaults: { ease: MOTION.ease, duration: MOTION.enter } });
      tl.from(q("eyebrow"), { opacity: 0, y: 12 })
        .from(q("title"), { yPercent: 110, duration: 0.9, stagger: 0.1 }, "-=0.45")
        .from(q("line"), { opacity: 0, y: 16 }, "-=0.5")
        .from(q("actions"), { opacity: 0, y: 16 }, "-=0.45")
        .from(q("chip"), { opacity: 0, y: 14, stagger: 0.06 }, "-=0.35")
        .from(q("stage"), { opacity: 0, x: 40, duration: 1.2 }, 0.2);
    });
    return () => mm.revert();
  }, []);
  return null;
}
