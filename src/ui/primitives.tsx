import type { AnchorHTMLAttributes, ElementType, HTMLAttributes, ReactNode } from "react";
import type { AppState } from "../content";
import { SplitWords } from "./SplitWords";

const cx = (...a: (string | false | undefined)[]) => a.filter(Boolean).join(" ");

export function Panel({ as: Tag = "div", variant = "panel", className, ...rest }: HTMLAttributes<HTMLElement> & { as?: ElementType; variant?: "panel" | "glass" }) {
  return <Tag className={cx(variant === "glass" ? "glass" : "panel", className)} {...rest} />;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx("eyebrow", className)}>{children}</p>;
}

/** Eyebrow and heading left, one muted line right (two columns from 1100px). */
export function SectionHead({ title, line, eyebrow, id }: { title: string; line?: string; eyebrow?: string; id: string }) {
  return (
    <header className="sec-head">
      <div className="sec-head-l">
        {eyebrow && <p className="eyebrow" data-reveal="block">{eyebrow}</p>}
        <h2 id={id} className="h2" aria-label={title}><SplitWords text={title} /></h2>
      </div>
      {line && <p className="sec-line" data-reveal="block">{line}</p>}
    </header>
  );
}

export type ChipTone = "neutral" | "accent" | "positive";
export function Chip({ children, tone = "neutral", dashed, className }: { children: ReactNode; tone?: ChipTone; dashed?: boolean; className?: string }) {
  return <span className={cx("chip", `chip--${tone}`, dashed && "chip--dashed", className)}>{children}</span>;
}

const STATE_TONE: Record<AppState, ChipTone> = { Live: "positive", "Live demo": "accent", "Live (sign-in)": "accent", "Coming soon": "neutral" };
/** Status chip: dot plus word. Solid dot = live, ring = demo or sign-in, dashed ring = coming soon. */
export function StatusChip({ state, className }: { state: AppState; className?: string }) {
  return (
    <span className={cx("chip", "status", `chip--${STATE_TONE[state]}`, className)} data-state={state}>
      <span className="status-dot" aria-hidden="true" />
      {state}
    </span>
  );
}

type Variant = "primary" | "secondary" | "ghost";
export function LinkButton({ variant = "secondary", small, className, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; small?: boolean }) {
  return <a className={cx("btn", `btn--${variant}`, small && "btn--sm", className)} {...rest} />;
}

export const isExternal = (href: string) => /^https?:/.test(href);
export const extProps = (href: string) => (isExternal(href) ? { target: "_blank", rel: "noreferrer noopener" } : {});
