import { X } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ElementType, HTMLAttributes, ReactNode } from "react";
import type { AppState } from "../content";

const cx = (...a: (string | false | undefined)[]) => a.filter(Boolean).join(" ");

/** Hub GlassPanel: a grouping surface. `glass` is the floating variant (blur) used over the 3D scene. */
export function Panel({ as: Tag = "div", variant = "panel", className, ...rest }: HTMLAttributes<HTMLElement> & { as?: ElementType; variant?: "panel" | "glass" }) {
  return <Tag className={cx("panel", variant === "glass" && "panel--glass", className)} {...rest} />;
}

/** Hub MicroLabel: 12px uppercase, letter-spaced. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx("eyebrow", className)}>{children}</p>;
}

/** Eyebrow (optional) + heading + one line, the hub ViewHeader pattern. */
export function SectionHead({ title, line, eyebrow, id }: { title: string; line?: string; eyebrow?: string; id?: string }) {
  return (
    <header className="sec-head" data-reveal="block">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 id={id} className="h2">{title}</h2>
      {line && <p className="sec-line">{line}</p>}
    </header>
  );
}

export type ChipTone = "neutral" | "accent" | "positive";
export function Chip({ children, tone = "neutral", className }: { children: ReactNode; tone?: ChipTone; className?: string }) {
  return <span className={cx("chip", `chip--${tone}`, className)}>{children}</span>;
}

const STATE_TONE: Record<AppState, ChipTone> = { Live: "positive", "Runs on your computer": "accent", "In build": "neutral", "Coming soon": "neutral" };
/** Status chip: a dot plus the word. The word carries the meaning; the dot shape differs too (solid, ring, dashed). */
export function StatusChip({ state, className }: { state: AppState; className?: string }) {
  return (
    <span className={cx("chip", "status", `chip--${STATE_TONE[state]}`, className)} data-state={state}>
      <span className="status-dot" aria-hidden="true" />
      {state}
    </span>
  );
}

type Variant = "primary" | "secondary" | "ghost";
export function Button({ variant = "secondary", className, type = "button", ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type={type} className={cx("btn", `btn--${variant}`, className)} {...rest} />;
}
export function LinkButton({ variant = "secondary", className, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant }) {
  return <a className={cx("btn", `btn--${variant}`, className)} {...rest} />;
}
export function CloseButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button type="button" className="btn btn--ghost btn--icon" onClick={onClick} aria-label={label}>
      <X size={18} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
