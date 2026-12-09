import { ArrowRight } from "lucide-react";
import { content } from "../content";
import { LinkButton, extProps } from "../ui";
import { HeroStage } from "./HeroStage";

export function Hero() {
  const h = content.hero;
  return (
    <section id="top" className="sec sec--hero" aria-labelledby="h-hero">
      <div className="hero">
        <div className="hero-copy">
          <p className="eyebrow" data-hero="eyebrow">{h.eyebrow}</p>
          <h1 id="h-hero">
            {h.title.map((t) => (
              <span key={t} data-hero="title">{t}</span>
            ))}
          </h1>
          <p className="hero-line" data-hero="line">{h.line}</p>
          <div className="hero-actions" data-hero="actions">
            <LinkButton variant="primary" href={h.primary.href}>{h.primary.label}</LinkButton>
            <LinkButton href={h.secondary.href} {...extProps(h.secondary.href)}>{h.secondary.label}<ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" /></LinkButton>
          </div>
        </div>
        <HeroStage />
      </div>
    </section>
  );
}
