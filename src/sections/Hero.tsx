import { ArrowRight } from "lucide-react";
import { content } from "../content";
import { EmblemTile, LinkButton, extProps } from "../ui";
import { HeroStage } from "./HeroStage";

export function Hero() {
  const h = content.hero;
  return (
    <section id="top" className="hero-full" aria-labelledby="h-hero">
      <div className="hero-bg" aria-hidden="true">
        <img src={h.backdrop} alt="" width={1920} height={1080} decoding="async" fetchPriority="high" data-hero="backdrop" />
      </div>
      <HeroStage />
      <div className="hero-fade" aria-hidden="true" />
      <div className="hero-in">
        <div className="hero-copy">
          <p className="eyebrow" data-hero="eyebrow">{h.eyebrow}</p>
          <h1 id="h-hero">
            {h.title.map((t) => (
              <span key={t} className="hl"><span className="hl-in" data-hero="title">{t}</span></span>
            ))}
          </h1>
          <p className="hero-line" data-hero="line">{h.line}</p>
          <div className="hero-actions" data-hero="actions">
            <LinkButton variant="primary" className="btn--sheen" href={h.primary.href}>{h.primary.label}</LinkButton>
            <LinkButton href={h.secondary.href} {...extProps(h.secondary.href)}>{h.secondary.label}<ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" /></LinkButton>
          </div>
          <ul className="hero-chips">
            {content.systems.items.map((it) => (
              <li key={it.name} data-hero="chip">
                <a className="glass hero-chip" href={`#sys-${it.emblem}`}>
                  <EmblemTile name={it.emblem} color={it.color} size={24} />
                  {it.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
