import { content } from "../content";
import { Chip, SectionHead } from "../ui";
import { ShotFrame } from "./ShotCard";

export function Examples() {
  const e = content.examples;
  return (
    <section id="examples" className="sec" aria-labelledby="h-examples">
      <SectionHead id="h-examples" eyebrow={e.eyebrow} title={e.title} />
      <ul className="grid-3">
        {e.items.map((it) => (
          <li key={it.name} className="shot" data-reveal="block">
            <div className="shot-head">
              <h3>{it.name}</h3>
              <Chip tone={it.name === "HomeRizz" ? "accent" : "neutral"}>{it.chip}</Chip>
            </div>
            <ShotFrame href={it.href} host={it.host} image={it.image} label={`${e.action}: ${it.name}`} />
          </li>
        ))}
      </ul>
    </section>
  );
}
