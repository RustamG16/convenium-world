import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "../motion/gsap";
import { scrollToTarget } from "../motion/SmoothScroll";
import { content, type World } from "../content";
import { hasWebGL, useMedia, useReducedMotion } from "../hooks";
import { ui } from "../chrome";
import { FrameScrubber, FRAME_COUNT } from "./frames";
import { WorldPanel } from "../universe/WorldPanel";
import type { IntroState } from "../universe/Universe";

const Universe = lazy(() => import("../universe/Universe"));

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

export function Journey({ onMode, use3d }: { onMode: (m: "intro" | "map") => void; use3d: boolean }) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameWrap = useRef<HTMLDivElement>(null);
  const mapHost = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrimRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLParagraphElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const intro = useRef<IntroState>({ k: use3d ? 0 : 1 });
  const handedOver = useRef(false);
  const handoverFn = useRef<() => void>(() => {});

  const [mapMounted, setMapMounted] = useState(false);
  const [mapLive, setMapLive] = useState(false);
  const [collapsed, setCollapsed] = useState(reduced);
  const [selected, setSelected] = useState<string | null>(null);
  const lastFocus = useRef<string | null>(null);

  /* ---- film + scrub ---- */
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
        if (p >= BEATS.mapLead && use3d) setMapMounted(true);
        // the last frame pushes in slightly before the handover
        const push = Math.max(0, Math.min(1, (p - BEATS.push) / (BEATS.enter - BEATS.push)));
        if (!handedOver.current && frameWrap.current) frameWrap.current.style.transform = push ? `scale(${1 + 0.06 * push * push})` : "";
        if (p >= BEATS.enter && !handedOver.current) handoverFn.current();
        if (p >= BEATS.enter && !use3d) onMode("map");
        else if (p < BEATS.enter && !handedOver.current) onMode("intro");
      },
    });
    return () => {
      st.kill();
      scrub.destroy();
    };
  }, [reduced, use3d, onMode]);

  /* ---- handover: plain crossfade into the live universe, camera dash from the far pose ---- */
  const handover = useCallback(() => {
    if (handedOver.current || !use3d) return;
    handedOver.current = true;
    setMapMounted(true);
    const html = document.documentElement;
    window.__lenis?.stop();
    html.style.overflow = "hidden";
    const finish = () => {
      html.style.overflow = "";
      setCollapsed(true);
      onMode("map");
      requestAnimationFrame(() => {
        window.scrollTo(0, 0);
        window.__lenis?.scrollTo(0, { immediate: true, force: true });
        window.__lenis?.start();
        ScrollTrigger.getAll().forEach((t) => t.vars.trigger === rootRef.current && t.kill());
        ScrollTrigger.refresh();
      });
      setMapLive(true);
    };
    const run = () => {
      const tl = gsap.timeline({ onComplete: finish });
      tl.to(frameWrap.current, { opacity: 0, duration: 0.4, ease: "power1.out" }, 0);
      tl.to(mapHost.current, { opacity: 1, duration: 0.4, ease: "power1.out" }, 0);
      tl.to(intro.current, { k: 1, duration: 1.2, ease: "expo.out" }, 0);
    };
    // wait for the map chunk if it has not arrived yet
    let tries = 0;
    const wait = () => {
      if (mapHost.current?.querySelector("canvas") || tries++ > 40) run();
      else setTimeout(wait, 100);
    };
    wait();
  }, [use3d, onMode]);
  handoverFn.current = handover;

  const skip = () => {
    if (use3d) {
      handoverFn.current();
    } else {
      const el = document.getElementById("worlds");
      if (el) scrollToTarget(el);
    }
  };

  /* ---- reduced motion: the stage is one screen, the map is the list below ---- */
  useEffect(() => {
    if (reduced) setCollapsed(true);
  }, [reduced]);

  /* ---- selection, Escape, focus return ---- */
  const select = useCallback((id: string | null) => setSelected(id), []);
  useEffect(() => {
    if (selected) lastFocus.current = selected;
    else if (lastFocus.current) {
      const id = lastFocus.current;
      let tries = 0;
      // the label is hidden until the scene draws its next frame, so retry briefly
      const t = setInterval(() => {
        const el = rootRef.current?.querySelector<HTMLElement>(`[data-world="${id}"]`);
        el?.focus({ preventScroll: true });
        if ((el && document.activeElement === el) || ++tries > 25) clearInterval(t);
      }, 60);
      return () => clearInterval(t);
    }
  }, [selected]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selected) setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const [glFailed, setGlFailed] = useState(false);
  const world: World | undefined = content.worlds.find((w) => w.id === selected);
  const cards = content.journey.cards;
  const showMap = use3d && !glFailed;

  return (
    <section id="universe" ref={rootRef} className="runway" data-collapsed={collapsed || undefined} aria-label={ui.universeAria} data-step>
      <div className="stage">
        {showMap && mapMounted && (
          <div ref={mapHost} className="map-host" style={{ opacity: mapLive ? 1 : 0 }} data-live={mapLive || undefined}>
            <Suspense fallback={null}>
              <Universe worlds={content.worlds} selected={selected} onSelect={select} intro={intro.current} interactive={mapLive} onContextLost={() => setGlFailed(true)} />
            </Suspense>
          </div>
        )}
        <div ref={frameWrap} className="frame" aria-hidden="true" style={{ opacity: mapLive ? 0 : 1, pointerEvents: mapLive ? "none" : undefined }}>
          <canvas ref={canvasRef} width={1280} height={720} />
          <div className="frame-veil" />
        </div>

        {!mapLive && (
          <>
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
          </>
        )}

        <h1 className="sr-only">{content.meta.title}</h1>
        {mapLive && world && <WorldPanel world={world} onClose={() => setSelected(null)} variant="stage" />}
      </div>
    </section>
  );
}

export { hasWebGL, useMedia };
