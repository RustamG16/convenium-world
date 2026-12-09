import { content } from "../content";
import { EmblemTile } from "../ui";

/** Owner-only comparison page, shown at ?emblems. Not linked from the page. */
export function Emblems() {
  const e = content.emblemsPanel;
  return (
    <main className="emblems">
      <div className="glass">
        <p className="eyebrow">{e.title}</p>
        <div className="emblem-row">
          {e.options.map((o) => (
            <div key={o.label} className="emblem-opt"><EmblemTile name={o.name} color={o.color} size={56} />{o.label}</div>
          ))}
        </div>
        <div className="emblem-row">
          {e.keep.map((o) => (
            <div key={o.label} className="emblem-opt"><EmblemTile name={o.name} color={o.color} size={56} />{o.label}</div>
          ))}
        </div>
      </div>
    </main>
  );
}
