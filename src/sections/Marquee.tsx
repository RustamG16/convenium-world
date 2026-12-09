import { content } from "../content";

/** Two drifting rows of generated art. Decorative: hidden from assistive tech, no heading. */
export function Marquee() {
  const all = content.marquee;
  const rows = [all, [...all.slice(5), ...all.slice(0, 5)]];
  return (
    <div className="marquee" aria-hidden="true">
      {rows.map((row, r) => (
        <div key={r} className="marquee-row">
          <div className={`marquee-track${r ? " rev" : ""}`}>
            {[...row, ...row].map((src, i) => (
              <div key={i} className="marquee-item glass"><img src={src} alt="" width={640} height={360} loading="lazy" decoding="async" /></div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
