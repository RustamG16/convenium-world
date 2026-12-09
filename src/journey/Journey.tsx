import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "../motion/gsap";
import { scrollToTarget } from "../motion/SmoothScroll";
import { content } from "../content";
import { hasWebGL, useMedia, useReducedMotion } from "../hooks";
import { ui } from "../chrome";
import { FrameScrubber, FRAME_COUNT } from "./frames";

/** The beat sheet, as fractions of the scrub (see workflows/build/instructions.md). */
export const BEATS = { cue: 0.04, film: 0.96, mapLead: 0.9, push: 0.93, skipOut: 0.96, enter: 0.985 } as const;
export const TITLES = [0.14, 0.42, 0.7] as const;
const TITLE = { span: 0.12, edge: 0.06, rise: 24 };

const titleAt = (p: number, c: number) => {
  const a = c - TITLE.span;
  const b = c + TITLE.span;
  if (p <= a || p >= b) return 0;
  return Math.min(1, (p - a) / TITLE.edge, (b - p) / TITLE.edge);
};

/** The journey film: a scrubbed runway of frames with three title cards. It ends on the last frame; the page then goes on to the universe window. */
export function Journey({ onMode }: { onMode: (m: "intro" | "map") => void; use3d?: boolean }) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameWrap = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrimRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLParagraphElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const [collapsed, setCollapsed] = useState(reduced);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const scrub = new FrameScrubber(canvas);
    if (reduced) {
      scrub.setFrame(FRAME_COUNT - 1);
      cardRefs.current[0] && (cardRefs.current[0].style.opacity = "1");
      onMode("map");
      return () => scrub.destroy();
    }
    scrub.setFrame(0);
    const root = rootRef.current!;
    const showTitles = (p: number) => {
      let strongest = 0;
      TITLES.forEach((c, i) => {
        const el = cardRefs.current[i];
        if (!el) return;
        const k = titleAt(p, c);
        strongest = Math.max(strongest, k);
        el.style.opacity = k.toFixed(3);
        el.style.transform = k >= 1 || k <= 0 ? "" : `translate3d(0, ${((1 - k) * TITLE.rise).toFixed(1)}px, 0)`;
        const rule = el.querySelector<HTMLElement>("[data-rule]");
        if (rule) rule.style.transform = `scaleX(${(p < c ? k * k : k > 0 ? 1 : 0).toFixed(3)})`;
      });
      if (scrimRef.current) scrimRef.current.style.opacity = strongest.toFixed(3);
    };
    const st = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        scrub.setFrame((Math.min(p, BEATS.film) / BEATS.film) * (FRAME_COUNT - 1));
        showTitles(p);
        if (cueRef.current) cueRef.current.style.opacity = String(Math.max(0, 1 - p / BEATS.cue));
        if (skipRef.current) skipRef.current.style.opacity = p > BEATS.skipOut ? "0" : "";
        onMode(p >= BEATS.enter ? "map" : "intro");
      },
    });
    return () => {
      st.kill();
      scrub.destroy();
    };
  }, [reduced, onMode]);

  useEffect(() => {
    if (reduced) setCollapsed(true);
  }, [reduced]);

  const skip = () => {
    const el = document.getElementById(content.universeWindow.id);
    if (el) scrollToTarget(el);
  };

  const cards = content.journey.cards;
  return (
    <section id="universe" ref={rootRef} className="runway" data-collapsed={collapsed || undefined} aria-label={ui.universeAria} data-step>
      <div className="stage">
        <div ref={frameWrap} className="frame" aria-hidden="true">
          <canvas ref={canvasRef} width={1280} height={720} />
          <div className="frame-veil" />
        </div>
        <div ref={scrimRef} className="scrim" aria-hidden="true" style={reduced ? { opacity: 1 } : undefined} />
        {cards.map((c, i) => (
          <div key={c.title} ref={(el) => { cardRefs.current[i] = el; }} className="title-card" style={{ opacity: 0 }} aria-hidden="true">
            <div className="title-block">
              <p className="title-label">{c.label}</p>
              <p className="title-main">{c.title}</p>
              <span className="title-rule" data-rule aria-hidden="true" />
              <p className="title-line">{c.line}</p>
            </div>
          </div>
        ))}
        {!reduced && (
          <p ref={cueRef} className="scroll-cue">
            <span>{content.journey.scrollCue}</span>
            <i aria-hidden="true" />
          </p>
        )}
        {!reduced && (
          <button ref={skipRef} type="button" className="btn btn--ghost skip" onClick={skip}>
            {content.journey.skip}
          </button>
        )}
        <h1 className="sr-only">{content.meta.title}</h1>
      </div>
    </section>
  );
}

export { hasWebGL, useMedia };
