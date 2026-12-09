import { Code, KeyRound, Network, Ship, Sparkles } from "lucide-react";
import { content } from "../content";
import { Chip, SectionHead } from "../ui";

const ICONS = { key: KeyRound, code: Code, ship: Ship, network: Network, sparkles: Sparkles };

export function Why() {
  const w = content.why;
  return (
    <section id="why" className="sec" aria-labelledby="h-why">
      <SectionHead id="h-why" eyebrow={w.eyebrow} title={w.title} line={w.line} />
      <div className="why-top" data-reveal="block">
        {w.ownership.map((o) => {
          const Icon = ICONS[o.icon];
          return <Chip key={o.label} tone="positive"><Icon size={14} strokeWidth={1.75} aria-hidden="true" />{o.label}</Chip>;
        })}
      </div>
      <p className="eyebrow why-label">{w.whereLabel}</p>
      <ul className="grid-3">
        {w.blocks.map((b) => {
          const Icon = ICONS[b.icon];
          return (
            <li key={b.name} className="block panel" data-reveal="block">
              <span className="ic"><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></span>
              <h3>{b.name}</h3>
              <p>{b.text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
