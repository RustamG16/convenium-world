import { ArrowRight } from "lucide-react";
import { content } from "../content";
import { EmblemTile, SectionHead, StatusChip, extProps } from "../ui";

export function Systems() {
  const s = content.systems;
  return (
    <section id="systems" className="sec" aria-labelledby="h-systems">
      <SectionHead id="h-systems" eyebrow={s.eyebrow} title={s.title} line={s.line} />
      <ul className="bento">
        {s.items.map((it) => {
          const inner = (
            <>
              <div className="app-cover"><img src={it.cover} alt="" width={1280} height={720} loading="lazy" decoding="async" /></div>
              <div className="app-body">
                <div className="app-card-top">
                  <span className="app-name"><EmblemTile name={it.emblem} color={it.color} /><h3>{it.name}</h3></span>
                  <StatusChip state={it.state} />
                </div>
                <p>{it.line}</p>
                {it.href && it.action && (
                  <span className="card-action">{it.action}<ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" /></span>
                )}
              </div>
            </>
          );
          const common = { id: `sys-${it.emblem}`, "data-k": it.emblem, "data-reveal": "block", style: { ["--c" as string]: it.color } };
          return (
            <li key={it.name} style={{ display: "contents" }}>
              {it.href ? (
                <a className="app-card panel" href={it.href} {...common} {...extProps(it.href)}>{inner}</a>
              ) : (
                <div className="app-card panel app-card--static" {...common}>{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
