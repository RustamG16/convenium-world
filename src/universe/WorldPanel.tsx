import { useEffect, useRef } from "react";
import type { World } from "../content";
import { asset } from "../hooks";
import { ui } from "../ui";
import { scrollToTarget } from "../motion/SmoothScroll";
import { Emblem } from "../sections/Emblem";

export function WorldPanel({ world, onClose, variant }: { world: World; onClose: () => void; variant: "stage" | "sheet" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, [world.id]);

  const href = world.href;
  const external = !!href && /^https?:/.test(href);
  const inPage = !!href && href.startsWith("#");

  return (
    <aside
      ref={ref}
      tabIndex={-1}
      className={`world-panel world-panel--${variant}`}
      aria-label={ui.detailsAria(world.name)}
      style={{ ["--c" as string]: world.color }}
    >
      <div className="wp-head">
        <span className="wp-emblem" aria-hidden="true">
          <Emblem name={world.emblem} />
        </span>
        <div>
          <h2 className="wp-name">{world.name}</h2>
          <p className="state" data-state={world.state}>{world.state}</p>
        </div>
        <button type="button" className="wp-close" onClick={onClose} aria-label={ui.close}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
        </button>
      </div>
      <p className="wp-line">{world.line}</p>
      {world.screenshot[0] && <img className="wp-shot" src={asset(world.screenshot[0])} alt="" loading="lazy" />}
      <p className="wp-text">{world.panel}</p>
      {href ? (
        <a
          className="btn btn-solid wp-open"
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          onClick={
            inPage
              ? (e) => {
                  e.preventDefault();
                  const el = document.querySelector(href);
                  onClose();
                  if (el) scrollToTarget(el);
                }
              : undefined
          }
        >
          {ui.open}
          <span className="sr-only"> {world.name}: {world.action}</span>
        </a>
      ) : (
        <p className="wp-soon">{world.state}</p>
      )}
    </aside>
  );
}
