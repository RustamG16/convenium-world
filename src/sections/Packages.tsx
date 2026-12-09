import { Layers, Sparkles } from "lucide-react";
import { content } from "../content";
import { Chip, EmblemTile, SectionHead } from "../ui";

export function Packages() {
  const p = content.packages;
  return (
    <section id="packages" className="sec dotted" aria-labelledby="h-packages">
      <SectionHead id="h-packages" eyebrow={p.eyebrow} title={p.title} line={p.line} />
      <div className="pkg">
        <div className="pkg-art" data-reveal="media">
          <span className="pkg-glow" aria-hidden="true" />
          <div className="pkg-float">
            <img className="pkg-img" src={p.art} alt="" width={1600} height={1200} loading="lazy" decoding="async" />
          </div>
        </div>
        <div className="pkg-flow" data-reveal="block">
          <div className="pkg-name"><Layers size={22} strokeWidth={1.75} aria-hidden="true" />{p.name}</div>
          <div className="flow-wrap">
            <div className="flow-track" aria-hidden="true">
              <span className="flow-draw" data-draw />
              <span className="flow-pulse"><i /></span>
            </div>
            <ol className="flow">
              {p.steps.map((s) => (
                <li key={s.system} className="flow-node">
                  <EmblemTile name={s.emblem} color={s.color} size={56} />
                  <div>
                    <h3>{s.system}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <p className="pkg-note"><Sparkles size={18} strokeWidth={1.75} aria-hidden="true" />{p.note}</p>
        </div>
      </div>
      <div className="types" data-reveal="block">
        <p className="eyebrow">{p.typesLabel}</p>
        <div className="types-grid">
          <div className="type-card type-card--first panel">
            <img src={p.firstType.image} alt="" width={160} height={120} loading="lazy" decoding="async" />
            <div><h3>{p.firstType.name}</h3><Chip tone="accent">{p.firstType.chip}</Chip></div>
          </div>
          {Array.from({ length: p.nextCount }, (_, i) => (
            <div key={i} className="type-card type-card--next"><span>{p.nextType}</span></div>
          ))}
        </div>
        <p className="types-line">{p.typesLine}</p>
      </div>
    </section>
  );
}
