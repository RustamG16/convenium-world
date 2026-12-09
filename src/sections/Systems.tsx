import { ArrowRight } from "lucide-react";
import { content } from "../content";
import { EmblemTile, SectionHead, StatusChip, extProps } from "../ui";

export function Systems() {
  const s = content.systems;
  return (
    <section id="systems" className="sec" aria-labelledby="h-systems">
      <SectionHead id="h-systems" eyebrow={s.eyebrow} title={s.title} line={s.line} />
      <ul className="grid-5">
        {s.items.map((it) => {
          const inner = (
            <>
              <div className="app-card-top">
                <EmblemTile name={it.emblem} color={it.color} />
                <StatusChip state={it.state} />
              </div>
              <h3>{it.name}</h3>
              <p>{it.line}</p>
              {it.href && it.action && (
                <span className="card-action">{it.action}<ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" /></span>
              )}
            </>
          );
          return (
            <li key={it.name} className="app-wrap" style={{ display: "contents" }}>
              {it.href ? (
                <a className="app-card panel" style={{ ["--c" as string]: it.color }} href={it.href} data-reveal="block" {...extProps(it.href)}>{inner}</a>
              ) : (
                <div className="app-card panel" style={{ ["--c" as string]: it.color }} data-reveal="block">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
