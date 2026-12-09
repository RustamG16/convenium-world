import { useEffect, useRef } from "react";
import { ExternalLink } from "lucide-react";
import type { World } from "../content";
import { asset } from "../hooks";
import { ui } from "../chrome";
import { scrollToTarget } from "../motion/SmoothScroll";
import { CloseButton, EmblemTile, LinkButton, StatusChip } from "../ui";

/** Details panel over the scene: the ArkhEthos destination panel (docked right, 360px, blur) in the hub's glass surface. */
export function WorldPanel({ world, onClose, variant, onNavigate }: { world: World; onClose: () => void; variant: "stage" | "sheet"; onNavigate?: (href: string) => void }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, [world.id]);

  const href = world.href;
  const external = !!href && /^https?:/.test(href);
  const relative = !!href && /^\.\.?\//.test(href); // ./marketing/: a page of this site, opened in a new tab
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
        <EmblemTile name={world.emblem} color={world.color} size={40} />
        <div className="wp-title">
          <h2 className="wp-name">{world.name}</h2>
          <StatusChip state={world.state} />
        </div>
        <CloseButton onClick={onClose} label={ui.close} />
      </div>
      <p className="wp-line">{world.line}</p>
      {world.screenshot[0] && <img className="wp-shot" src={asset(world.screenshot[0])} alt="" loading="lazy" />}
      <p className="wp-text">{world.panel}</p>
      {href ? (
        <LinkButton
          variant="primary"
          className="wp-open"
          href={href}
          {...(external || relative ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          onClick={
            inPage
              ? (e) => {
                  e.preventDefault();
                  if (onNavigate) return onNavigate(href);
                  const el = document.querySelector(href);
                  onClose();
                  if (el) scrollToTarget(el);
                }
              : undefined
          }
        >
          {ui.open}
          {external && <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />}
          <span className="sr-only"> {world.name}: {world.action}</span>
        </LinkButton>
      ) : null}
    </aside>
  );
}
