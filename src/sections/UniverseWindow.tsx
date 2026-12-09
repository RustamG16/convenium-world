import { ArrowRight } from "lucide-react";
import { content } from "../content";
import { LinkButton, SplitWords } from "../ui";

/** Full-bleed band: the capture with a slow ken-burns, glass panel bottom-left. */
export function UniverseWindow() {
  const u = content.universe;
  return (
    <section id="universe" className="uni-band" aria-labelledby="h-universe">
      <div className="uni-media" aria-hidden="true">
        {u.universeEmbedUrl ? (
          <iframe src={u.universeEmbedUrl} title={u.title} loading="lazy" />
        ) : (
          <img src={u.image} alt="" width={2880} height={1800} loading="lazy" decoding="async" />
        )}
      </div>
      <div className="uni-shade" aria-hidden="true" />
      <div className="uni-in">
        <div className="uni-panel glass" data-reveal="block">
          <p className="eyebrow">{u.eyebrow}</p>
          <h2 id="h-universe" className="h2" aria-label={u.title}><SplitWords text={u.title} /></h2>
          <p className="sec-line">{u.line}</p>
          <LinkButton variant="primary" href={u.href} target="_blank" rel="noreferrer noopener">{u.action}<ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" /></LinkButton>
        </div>
      </div>
    </section>
  );
}
