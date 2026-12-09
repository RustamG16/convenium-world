import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { content, type ClaimKind } from "../content";
import { ui } from "../chrome";
import { Block } from "../motion/Reveals";
import { Chip, Eyebrow, Panel, SectionHead, type ChipTone } from "../ui";

const KIND_TONE: Record<ClaimKind, ChipTone> = { Fact: "positive", Observation: "neutral", Plan: "accent", Open: "neutral" };
/** How a claim may be read: a fact, the founder's observation, a plan, or still open. The word carries the meaning. */
export function KindChip({ kind }: { kind: ClaimKind }) {
  return <Chip tone={KIND_TONE[kind]}>{ui.kind[kind]}</Chip>;
}

/** Items with a title, a body and a claim kind: one compact row each, text held to a readable measure. */
function KindRows({ items }: { items: { title: string; body: string; kind: ClaimKind }[] }) {
  return (
    <Panel as="ul" className="kind-rows" data-reveal="block">
      {items.map((s) => (
        <li key={s.title}>
          <div className="kind-top">
            <h3 className="h3">{s.title}</h3>
            <KindChip kind={s.kind} />
          </div>
          <p className="copy">{s.body}</p>
        </li>
      ))}
    </Panel>
  );
}

export function Summary() {
  const s = content.summary;
  return (
    <section id={s.id} className="section" data-step>
      <div className="wrap">
        <SectionHead title={s.headline} line={s.lead} />
        <Panel as="dl" className="def-rows" data-reveal="block">
          {s.rows.map((r) => (
            <div key={r.label} className="def-row">
              <dt className="eyebrow">{r.label}</dt>
              <dd className="copy">{r.body}</dd>
            </div>
          ))}
        </Panel>
        <Block as="p" className="note">{s.note}</Block>
      </div>
    </section>
  );
}

export function Problem() {
  const p = content.problem;
  return (
    <section id={p.id} className="section" data-step>
      <div className="wrap">
        <SectionHead title={p.headline} line={p.intro} />
        <ul className="grid grid-2">
          {p.observations.map((o) => (
            <Panel as="li" key={o.title} className="card" data-reveal="block">
              <h3 className="h3">{o.title}</h3>
              <p className="copy">{o.body}</p>
            </Panel>
          ))}
        </ul>
        <Panel className="card inside" data-reveal="block">
          <h3 className="h3">{p.inside.title}</h3>
          <p className="copy">{p.inside.body}</p>
        </Panel>
        <Block as="p" className="note">{p.evidence}</Block>
      </div>
    </section>
  );
}

export function Market() {
  const m = content.market;
  return (
    <section id={m.id} className="section" data-step>
      <div className="wrap">
        <SectionHead title={m.headline} line={m.intro} />
        <KindRows items={m.segments} />
        <Panel className="card size-note" data-reveal="block">
          <Eyebrow>{m.size.title}</Eyebrow>
          <p className="copy">{m.size.body}</p>
        </Panel>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const h = content.howItWorks;
  return (
    <section id={h.id} className="section" data-step>
      <div className="wrap">
        <SectionHead title={h.headline} line={h.intro} />
        <Panel as="ol" className="steps" data-reveal="block">
          {h.steps.map((s, i) => (
            <li key={s.title}>
              <span className="step-n" aria-hidden="true">{i + 1}</span>
              <div className="step-text">
                <h3 className="h3">{s.title.replace(/^\d+\.\s*/, "")}</h3>
                <p className="copy">{s.body}</p>
              </div>
            </li>
          ))}
        </Panel>
        <Block as="p" className="note">{h.rule}</Block>
      </div>
    </section>
  );
}

export function BusinessModel() {
  const b = content.businessModel;
  return (
    <section id={b.id} className="section" data-step>
      <div className="wrap">
        <SectionHead title={b.headline} line={b.intro} />
        <KindRows items={b.streams} />
        <div className="grid grid-2 notes-pair">
          <Panel className="card" data-reveal="block"><p className="copy">{b.pricing}</p></Panel>
          <Panel className="card" data-reveal="block"><KindChip kind="Open" /><p className="copy">{b.open}</p></Panel>
        </div>
      </div>
    </section>
  );
}

export function GoToMarket() {
  const g = content.goToMarket;
  return (
    <section id={g.id} className="section" data-step>
      <div className="wrap">
        <SectionHead title={g.headline} line={g.intro} />
        <KindRows items={g.channels} />
        <Block as="p" className="note">{g.rule}</Block>
      </div>
    </section>
  );
}

export function WhyUs() {
  const w = content.whyUs;
  return (
    <section id={w.id} className="section" data-step>
      <div className="wrap">
        <SectionHead title={w.headline} line={w.intro} />
        <ul className="grid grid-3">
          {w.points.map((p) => (
            <Panel as="li" key={p.title} className="card" data-reveal="block">
              <h3 className="h3">{p.title}</h3>
              <p className="copy">{p.body}</p>
            </Panel>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Risks() {
  const r = content.risks;
  return (
    <section id={r.id} className="section" data-step>
      <div className="wrap">
        <SectionHead title={r.headline} line={r.intro} />
        <ul className="risk-list">
          {r.items.map((it) => (
            <Panel as="li" key={it.risk} className="risk-row" data-reveal="block">
              <div className="risk-cell">
                <Eyebrow>{ui.risk}</Eyebrow>
                <p className="copy">{it.risk}</p>
              </div>
              <div className="risk-cell risk-answer">
                <Eyebrow>{ui.answer}</Eyebrow>
                <p className="copy">{it.answer}</p>
              </div>
            </Panel>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Company() {
  const c = content.company;
  return (
    <section id={c.id} className="section" data-step>
      <div className="wrap">
        <SectionHead title={c.headline} />
        <Panel as="dl" className="def-rows" data-reveal="block">
          {c.facts.map((f) => (
            <div key={f.label} className="def-row">
              <dt className="eyebrow">{f.label}</dt>
              <dd className="copy">
                {f.value} <KindChip kind={f.kind} />
              </dd>
            </div>
          ))}
        </Panel>
        <ul className="grid grid-2 team">
          {c.team.map((t) => (
            <Panel as="li" key={t.name} className="card" data-reveal="block">
              <h3 className="h3">{t.name}</h3>
              <Eyebrow>{t.role}</Eyebrow>
              <p className="copy">{t.does}</p>
            </Panel>
          ))}
        </ul>
        <Block as="p" className="note">{c.note}</Block>
      </div>
    </section>
  );
}

export function Ask() {
  const a = content.ask;
  return (
    <section id={a.id} className="section" data-step>
      <div className="wrap">
        <SectionHead title={a.headline} line={a.intro} />
        <ul className="grid grid-3">
          {a.items.map((it) => (
            <Panel as="li" key={it.title} className="card" data-reveal="block">
              <h3 className="h3">{it.title}</h3>
              <p className="copy">{it.body}</p>
            </Panel>
          ))}
        </ul>
        <Block as="p" className="note ask-close">{a.close}</Block>
      </div>
    </section>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const uid = useId();
  const btn = `${uid}-b`;
  const reg = `${uid}-r`;
  return (
    <li className="disclosure" data-open={open || undefined}>
      <h3 className="disc-h">
        <button type="button" id={btn} className="disc-btn" aria-expanded={open} aria-controls={reg} onClick={() => setOpen((o) => !o)}>
          <span>{q}</span>
          <ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </h3>
      <div id={reg} role="region" aria-labelledby={btn} className="disc-region" inert={!open}>
        <div className="disc-inner">
          <p className="copy">{a}</p>
        </div>
      </div>
    </li>
  );
}

export function Faq() {
  const f = content.faq;
  return (
    <section id={f.id} className="section" data-step>
      <div className="wrap">
        <SectionHead title={f.headline} />
        <Panel as="ul" className="faq-list" data-reveal="block">
          {f.items.map((it) => (
            <FaqItem key={it.q} q={it.q} a={it.a} />
          ))}
        </Panel>
      </div>
    </section>
  );
}
