import { CircleCheck, Hammer, Inbox, MessagesSquare, Network } from "lucide-react";
import { content } from "../content";
import { Chip, LinkButton, SectionHead } from "../ui";

const ICONS = { chat: MessagesSquare, inbox: Inbox, check: CircleCheck, hammer: Hammer };

export function HowItWorks() {
  const h = content.how;
  return (
    <section id="how" className="sec dotted" aria-labelledby="h-how">
      <SectionHead id="h-how" eyebrow={h.eyebrow} title={h.title} />
      <div className="rail" aria-hidden="true" />
      <ol className="how" style={{ margin: 0, padding: 0, listStyle: "none" }}>
        {h.steps.map((s, i) => {
          const Icon = ICONS[s.icon];
          return (
            <li key={s.name} className="step panel" data-reveal="block">
              <span className="step-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span className="step-ic"><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></span>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
              {i === 1 && (
                <div className="mock" aria-hidden="true">
                  <span><Network size={16} strokeWidth={1.75} />{h.mockRequest}</span>
                  <span className="btn btn--primary btn--sm" style={{ pointerEvents: "none" }}>{h.mockApprove}</span>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div className="how-foot" data-reveal="block">
        {h.chips.map((c) => <Chip key={c} tone="positive">{c}</Chip>)}
        {h.architectureUrl && <LinkButton href={h.architectureUrl} target="_blank" rel="noreferrer noopener">{h.architectureLabel}</LinkButton>}
      </div>
    </section>
  );
}
