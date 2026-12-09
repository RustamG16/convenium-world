import { useGSAP } from "@gsap/react";
import type { ElementType, ReactNode } from "react";
import { gsap, ScrollTrigger } from "./gsap";
import { MOTION, MQ } from "./motion";

type Kind = "line" | "block" | "media";

/** Position among the reveal targets of the same grid or list, so a row of cards staggers. */
function siblingIndex(t: HTMLElement): number {
  const group = t.closest("li")?.parentElement ?? t.parentElement;
  if (!group || group.tagName === "SECTION") return 0;
  return Array.from(group.querySelectorAll<HTMLElement>("[data-reveal]")).indexOf(t);
}

/** Anything with data-reveal="line|block|media" gets an entrance. Opacity and transform only, never visibility. */
export function Reveals() {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const build = (dist: number, dur: number, mediaDur: number) => () => {
        const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
        const tweens = targets.map((t, i) => {
          const kind = t.dataset.reveal as Kind;
          const el = kind === "line" ? t.querySelector<HTMLElement>("[data-reveal-inner]") : t;
          if (!el) return null;
          if (kind === "line") gsap.set(el, { opacity: 0, yPercent: MOTION.yPercentLine });
          else gsap.set(el, { opacity: 0, y: dist });
          return gsap.to(el, {
            opacity: 1,
            y: 0,
            yPercent: 0,
            delay: Math.min(siblingIndex(t), 5) * MOTION.stagger,
            duration: kind === "media" ? mediaDur : dur,
            ease: MOTION.ease,
            immediateRender: false,
            onComplete: () => {
              t.dataset.revealDone = "1";
              gsap.set(el, { clearProps: "opacity,transform" });
            },
            scrollTrigger: { trigger: t, id: `reveal-${i}`, start: MOTION.start, once: true, invalidateOnRefresh: true },
          });
        });
        const onFocus = (e: FocusEvent) => {
          const c = (e.target as HTMLElement).closest?.<HTMLElement>("[data-reveal]");
          if (!c || c.dataset.revealDone) return;
          tweens.find((tw) => tw?.scrollTrigger?.trigger === c)?.progress(1);
        };
        document.addEventListener("focusin", onFocus, true);
        const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
        /* Images and lazy chunks change the page height after the triggers are measured: re-measure, debounced. */
        let tm = 0;
        const ro = new ResizeObserver(() => {
          window.clearTimeout(tm);
          tm = window.setTimeout(() => ScrollTrigger.refresh(), 150);
        });
        ro.observe(document.body);
        return () => {
          cancelAnimationFrame(raf);
          window.clearTimeout(tm);
          ro.disconnect();
          document.removeEventListener("focusin", onFocus, true);
          tweens.forEach((tw) => {
            tw?.scrollTrigger?.kill();
            tw?.kill();
          });
        };
      };
      mm.add(MQ.desktopMotion, build(MOTION.yBlock, MOTION.enter, MOTION.media));
      mm.add(MQ.mobileMotion, build(MOTION.yBlockMobile, MOTION.enterPhone, MOTION.enterPhone));
      return () => mm.revert();
    },
    { dependencies: [] },
  );
  return null;
}

export function Line({ children }: { children: ReactNode }) {
  return (
    <span className="line-mask" data-reveal="line">
      <span className="line-inner" data-reveal-inner>
        {children}
      </span>
    </span>
  );
}

export function Block({ children, className = "", as: Tag = "div" }: { children: ReactNode; className?: string; as?: ElementType }) {
  return (
    <Tag className={className} data-reveal="block">
      {children}
    </Tag>
  );
}

export function Media({ children, className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <div className={className} data-reveal="media">
      {children}
    </div>
  );
}
