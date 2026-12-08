import { useEffect, useRef, useState } from "react";
import { content } from "../content";
import { ui } from "../chrome";
import { WorldPanel } from "./WorldPanel";
import { EmblemTile, StatusChip } from "../ui";

/** The 2D fallback: the same worlds as a list (no WebGL, reduced motion, below 768 px). */
export function UniverseList() {
  const [sel, setSel] = useState<string | null>(null);
  const last = useRef<string | null>(null);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (sel) last.current = sel;
    else if (last.current) root.current?.querySelector<HTMLElement>(`[data-world="${last.current}"]`)?.focus({ preventScroll: true });
  }, [sel]);
  useEffect(() => {
    const on = (e: KeyboardEvent) => e.key === "Escape" && sel && setSel(null);
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [sel]);

  const world = content.worlds.find((w) => w.id === sel);
  return (
    <section id="worlds" ref={root} className="section worlds-list" aria-label={ui.worldsAria} data-step>
      <ul className="wl">
        {content.worlds.map((w) => (
          <li key={w.id}>
            <button type="button" data-world={w.id} className="wl-item" style={{ ["--c" as string]: w.color }} onClick={() => setSel(w.id)}>
              <EmblemTile name={w.emblem} color={w.color} />
              <span className="wl-name">{w.name}</span>
              <StatusChip state={w.state} />
              <span className="wl-line">{w.line}</span>
            </button>
          </li>
        ))}
      </ul>
      {world && <WorldPanel world={world} onClose={() => setSel(null)} variant="sheet" />}
    </section>
  );
}
