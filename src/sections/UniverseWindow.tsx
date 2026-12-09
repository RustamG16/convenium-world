import { ArrowRight, ArrowUpRight } from "lucide-react";
import { content } from "../content";
import { LinkButton, SectionHead } from "../ui";

export function UniverseWindow() {
  const u = content.universe;
  const bar = (
    <div className="shot-bar" aria-hidden="true">
      <span className="dots"><i /><i /><i /></span>
      <span className="url">{u.host}</span>
      <ArrowUpRight size={16} strokeWidth={1.75} />
    </div>
  );
  return (
    <section id="universe" className="sec" aria-labelledby="h-universe">
      <SectionHead id="h-universe" eyebrow={u.eyebrow} title={u.title} line={u.line} />
      <div data-reveal="block">
        {u.universeEmbedUrl ? (
          <div className="uni glass">{bar}<iframe src={u.universeEmbedUrl} title={u.title} loading="lazy" /></div>
        ) : (
          <a className="uni glass" href={u.href} target="_blank" rel="noreferrer noopener" aria-label={u.action}>
            {bar}
            <div className="shot-img"><img src={u.image} alt="" loading="lazy" decoding="async" /></div>
          </a>
        )}
        <div className="uni-action">
          <LinkButton variant="primary" href={u.href} target="_blank" rel="noreferrer noopener">{u.action}<ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" /></LinkButton>
        </div>
      </div>
    </section>
  );
}
