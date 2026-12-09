import { content } from "../content";
import { SectionHead } from "../ui";
import { ShotFrame } from "./ShotCard";

export function Ecosystem() {
  const e = content.ecosystem;
  return (
    <section id="ecosystem" className="sec" aria-labelledby="h-eco">
      <SectionHead id="h-eco" eyebrow={e.eyebrow} title={e.title} />
      <ul className="grid-2">
        {e.items.map((it) => (
          <li key={it.name} className="shot" data-reveal="block">
            <div className="shot-head">
              <h3>{it.name}</h3>
            </div>
            <p className="shot-sub">{it.line}</p>
            <ShotFrame href={it.href} host={it.host} image={it.image} label={`${e.action}: ${it.name}`} />
          </li>
        ))}
      </ul>
    </section>
  );
}
