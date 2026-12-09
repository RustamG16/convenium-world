import { Layers, Sparkles } from "lucide-react";
import { content } from "../content";
import { Chip, EmblemTile, SectionHead } from "../ui";

export function Packages() {
  const p = content.packages;
  return (
    <section id="packages" className="sec" aria-labelledby="h-packages">
      <SectionHead id="h-packages" eyebrow={p.eyebrow} title={p.title} line={p.line} />
      <div className="pkg panel" data-reveal="block">
        <div className="pkg-name"><Layers size={22} strokeWidth={1.75} aria-hidden="true" />{p.name}</div>
        <ol className="flow" style={{ margin: 0, padding: 0, listStyle: "none" }}>
          {p.steps.map((s) => (
            <li key={s.system} className="flow-node">
              <EmblemTile name={s.emblem} color={s.color} size={56} />
              <span className="flow-line" aria-hidden="true" />
              <h3>{s.system}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="pkg-foot">
          <p className="pkg-note"><Sparkles size={18} strokeWidth={1.75} aria-hidden="true" />{p.note}</p>
        </div>
      </div>
      <div className="types" data-reveal="block">
        <p className="eyebrow">{p.typesLabel}</p>
        <div className="types-row">
          <Chip tone="accent">{p.firstType}</Chip>
          {Array.from({ length: p.nextCount }, (_, i) => (
            <Chip key={i} dashed>{p.nextType}</Chip>
          ))}
        </div>
        <p>{p.typesLine}</p>
      </div>
    </section>
  );
}
