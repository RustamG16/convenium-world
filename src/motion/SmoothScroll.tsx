import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Lenis is the only smoothing; it drives ScrollTrigger. Off under reduced motion; touch stays native. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.2,
      syncTouch: false,
    });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    document.documentElement.classList.add("lenis");
    return () => {
      document.documentElement.classList.remove("lenis");
      gsap.ticker.remove(tick);
      delete window.__lenis;
      lenis.destroy();
    };
  }, []);
  return <>{children}</>;
}

/** Scroll to an element or y offset; Lenis when present, native otherwise. */
export function scrollToTarget(target: Element | number, opts: { immediate?: boolean; duration?: number } = {}) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(target as HTMLElement | number, { immediate: opts.immediate, duration: opts.duration ?? 1.1, force: true });
    return;
  }
  const y = typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: y, behavior: reduced || opts.immediate ? "auto" : "smooth" });
}
