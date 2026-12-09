import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { ExternalLink, Maximize2, X } from "lucide-react";
import { content, type World } from "../content";
import { ui } from "../chrome";
import { Button, LinkButton, SectionHead } from "../ui";
import { scrollToTarget } from "../motion/SmoothScroll";
import { WorldPanel } from "./WorldPanel";
import { UniverseList } from "./UniverseList";
import { useInView } from "../sections/LoopVideo";

const Universe = lazy(() => import("./Universe"));
const INTRO = { k: 1 };

/**
 * The universe as a window in the page: a framed 16:9 panel with the live scene (apps as ships docked at the station),
 * or an iframe when content.universeWindow.embedUrl is set. Expand uses the Fullscreen API with a fixed-position
 * fallback; Close (or Escape) returns to the same scroll position.
 */
export function UniverseWindow({ use3d }: { use3d: boolean }) {
  const w = content.universeWindow;
  const embed = w.embedUrl.trim();
  const slotRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const near = useInView(slotRef, 0, "100% 0px 100% 0px");
  const visible = useInView(slotRef, 0.01);
  const [mounted, setMounted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [glFailed, setGlFailed] = useState(false);
  const viaApi = useRef(false);
  const savedY = useRef(0);
  const lastFocus = useRef<string | null>(null);
  useEffect(() => { if (near) setMounted(true); }, [near]);

  const showScene = !embed && use3d && !glFailed;
  const world: World | undefined = content.worlds.find((x) => x.id === selected);

  const collapse = useCallback(async () => {
    const html = document.documentElement;
    if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
    viaApi.current = false;
    setExpanded(false);
    delete html.dataset.expanded;
    html.style.overflow = "";
    window.__lenis?.start();
    await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
    window.scrollTo(0, savedY.current);
    window.__lenis?.scrollTo(savedY.current, { immediate: true, force: true });
  }, []);

  const expand = useCallback(async () => {
    const html = document.documentElement;
    savedY.current = window.scrollY;
    html.dataset.expanded = "1";
    html.style.overflow = "hidden";
    window.__lenis?.stop();
    setExpanded(true);
    try {
      await frameRef.current?.requestFullscreen?.();
      viaApi.current = true;
    } catch {
      viaApi.current = false; // fixed-position fallback
    }
  }, []);

  useEffect(() => {
    const onFs = () => {
      if (!document.fullscreenElement && viaApi.current) void collapse();
    };
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, [collapse]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (selected) setSelected(null);
      else if (expanded) void collapse();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, expanded, collapse]);

  useEffect(() => () => {
    const html = document.documentElement;
    delete html.dataset.expanded;
    html.style.overflow = "";
  }, []);

  // focus returns to the world's label after the panel closes
  useEffect(() => {
    if (selected) lastFocus.current = selected;
    else if (lastFocus.current) {
      const id = lastFocus.current;
      let tries = 0;
      const t = setInterval(() => {
        const el = rootRef.current?.querySelector<HTMLElement>(`[data-world="${id}"]`);
        el?.focus({ preventScroll: true });
        if ((el && document.activeElement === el) || ++tries > 25) clearInterval(t);
      }, 60);
      return () => clearInterval(t);
    }
  }, [selected]);

  const navigate = useCallback(
    async (href: string) => {
      setSelected(null);
      if (expanded) await collapse();
      const el = document.querySelector(href);
      if (el) setTimeout(() => scrollToTarget(el), 60);
    },
    [expanded, collapse],
  );

  const canExpand = !!embed || showScene;
  return (
    <section id={w.id} ref={rootRef} className="section uw" data-step>
      <div className="wrap">
        <SectionHead title={w.headline} line={w.line} />
        {canExpand ? (
          <div className="uw-slot-wrap">
            <div ref={slotRef} className="uw-slot">
              <div ref={frameRef} className="panel uw-frame" data-expanded={expanded || undefined} role="group" aria-label={ui.windowAria}>
                <div className="uw-scene">
                  {embed ? (
                    <iframe className="uw-embed" src={embed} title={w.headline} loading="lazy" allow="fullscreen" />
                  ) : (
                    mounted && (
                      <Suspense fallback={null}>
                        <Universe worlds={content.worlds} selected={selected} onSelect={setSelected} intro={INTRO} interactive active={visible || expanded} onContextLost={() => setGlFailed(true)} />
                      </Suspense>
                    )
                  )}
                  {!embed && world && <WorldPanel world={world} onClose={() => setSelected(null)} variant="stage" onNavigate={navigate} />}
                </div>
                <div className="uw-bar">
                  {expanded ? (
                    <Button onClick={() => void collapse()}>
                      <X size={16} strokeWidth={1.75} aria-hidden="true" />
                      {w.close}
                    </Button>
                  ) : (
                    <Button onClick={() => void expand()}>
                      <Maximize2 size={16} strokeWidth={1.75} aria-hidden="true" />
                      {w.expand}
                    </Button>
                  )}
                  <LinkButton href={w.link} target="_blank" rel="noopener noreferrer">
                    {w.openLabel}
                    <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
                  </LinkButton>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="uw-plain">
            <UniverseList />
            <div className="uw-bar uw-bar--plain">
              <LinkButton href={w.link} target="_blank" rel="noopener noreferrer">
                {w.openLabel}
                <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
              </LinkButton>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
