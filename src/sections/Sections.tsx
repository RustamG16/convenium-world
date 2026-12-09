import { useId, useRef, useState } from "react";
import { Check, ChevronDown, ExternalLink } from "lucide-react";
import { ui } from "../chrome";
import { content, type AppBlock } from "../content";
import { asset, useReducedMotion } from "../hooks";
import { Block, Media } from "../motion/Reveals";
import { EmblemGlyph, EmblemTile, Eyebrow, LinkButton, Panel, SectionHead, StatusChip } from "../ui";
import { LoopVideo, useInView } from "./LoopVideo";
import { ConnectDiagram } from "./ConnectDiagram";

const Head = ({ text, line }: { text: string; line?: string }) => <SectionHead title={text} line={line} />;

function AppMore({ app, id }: { app: AppBlock; id: string }) {
  const [open, setOpen] = useState(false);
  const d = app.detail;
  const t = ui.detail;
  return (
    <div className="app-more" data-open={open || undefined}>
      <button type="button" className="btn btn--ghost more-btn" aria-expanded={open} aria-controls={`${id}-more`} onClick={() => setOpen((o) => !o)}>
        {open ? ui.less : ui.more}
        <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
        <span className="sr-only"> about {app.name}</span>
      </button>
      <div id={`${id}-more`} role="region" aria-label={`${app.name}: ${ui.more}`} className="disc-region" inert={!open}>
        <div className="disc-inner more-body">
          <div className="more-col">
            <Eyebrow>{t.what}</Eyebrow>
            <p className="copy">{d.what}</p>
            <Eyebrow>{t.day}</Eyebrow>
            <p className="copy">{d.day}</p>
            <Eyebrow>{t.hub}</Eyebrow>
            <p className="copy">{d.hub}</p>
          </div>
          <div className="more-col">
            <Eyebrow>{t.live}</Eyebrow>
            <ul className="facts">{d.live.map((x) => (<li key={x}><Check size={14} strokeWidth={2} aria-hidden="true" />{x}</li>))}</ul>
            <Eyebrow>{t.planned}</Eyebrow>
            <ul className="facts facts--plan">{d.planned.map((x) => (<li key={x}><span className="plan-dot" aria-hidden="true" />{x}</li>))}</ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function AppRow({ app }: { app: AppBlock }) {
  return (
    <Panel as="article" id={`ecosystem-${app.id}`} className="app-row" data-reveal="block" style={{ ["--c" as string]: app.color }} data-step>
      <div className="app-copy">
        <div className="app-top">
          <EmblemTile name={app.emblem} color={app.color} />
          <h3 className="h3 app-name">{app.name}</h3>
          <StatusChip state={app.state} />
        </div>
        <p className="app-head">{app.headline}</p>
        <p className="body">{app.body}</p>
        <ul className="facts">
          {app.facts.map((f) => (
            <li key={f}>
              <Check size={14} strokeWidth={2} aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
        {app.href && (
          <div>
            <LinkButton href={app.href} target="_blank" rel="noopener noreferrer">
              {app.action ?? app.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
            </LinkButton>
          </div>
        )}
        <AppMore app={app} id={`ecosystem-${app.id}`} />
      </div>
      <div className="shot">
        {app.screenshot[0] ? (
          <img src={asset(app.screenshot[0])} alt={`${app.name} screenshot`} loading="lazy" />
        ) : (
          <span className="shot-empty">
            <EmblemGlyph name={app.emblem} size={40} />
          </span>
        )}
      </div>
    </Panel>
  );
}

export function Ecosystem() {
  const e = content.ecosystem;
  return (
    <section id="ecosystem" className="section" data-step>
      <div className="wrap">
        <Head text={e.headline} line={e.line} />
        <div className="apps">
          {e.apps.map((a) => (
            <AppRow key={a.id} app={a} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Connect() {
  const c = content.connect;
  return (
    <section id="connect" className="section" data-step>
      <div className="wrap">
        <Head text={c.headline} />
        <div className="two">
          <Media className="diagram">
            <Panel>
              <ConnectDiagram nodes={c.nodes} />
            </Panel>
          </Media>
          <div className="stack">
            <Panel as="ul" className="rows" data-reveal="block">
              {c.nodes.map((n) => (
                <li key={n.id}>
                  <strong>{n.label}</strong>
                  <span>{n.line}</span>
                </li>
              ))}
            </Panel>
            <Block as="p" className="body">{c.paragraph}</Block>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Agents() {
  const a = content.agents;
  return (
    <section id="agents" className="section" data-step>
      <div className="wrap">
        <Head text={a.headline} line={a.intro} />
        <div className="two two-even">
          <Panel className="captain" data-reveal="block">
            <div className="captain-head">
              <Eyebrow>{a.example.department}</Eyebrow>
              <h3 className="h3">{a.example.name}</h3>
            </div>
            <ul className="rows">
              {a.example.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </Panel>
          <div className="stack">
            <Panel as="ul" className="rows rules" data-reveal="block">
              {a.rules.map((r) => (
                <li key={r}>
                  <Check size={16} strokeWidth={2} aria-hidden="true" />
                  {r}
                </li>
              ))}
            </Panel>
            <Block as="p" className="note">{a.note}</Block>
          </div>
        </div>
      </div>
    </section>
  );
}

const SYSTEM_LOOPS = ["hub", "design", "marketing", "academy", "engine"] as const;

export function Showreel() {
  const s = content.showreel;
  const main = s.items.find((i) => i.id === "by-hand")!;
  const teaser = s.items.find((i) => i.id === "teaser")!;
  const sys = s.items.find((i) => i.id === "system-films")!;
  const [on, setOn] = useState(false);
  const teaserRef = useRef<HTMLDivElement>(null);
  const sysRef = useRef<HTMLDivElement>(null);
  const teaserIn = useInView(teaserRef);
  const sysIn = useInView(sysRef, 0.3);
  const reduced = useReducedMotion();
  return (
    <section id="showreel" className="section" data-step>
      <div className="wrap">
        <Head text={s.headline} line={s.line} />
        <Media className="player">
          <video
            src={asset(main.src)}
            poster={asset(main.poster)}
            controls
            playsInline
            preload="none"
            aria-label={`${main.title}: ${main.caption}`}
            onPlay={() => setOn(true)}
            data-on={on || undefined}
          />
        </Media>
        <p className="cap">
          <strong>{main.title}</strong> {main.caption}
        </p>
        <div className="loops">
          <figure ref={teaserRef} className="loop-fig">
            <LoopVideo src={teaser.src} poster={teaser.poster} playing={teaserIn && !reduced} className="loop-wide" />
            <figcaption>
              <strong>{teaser.title}</strong> {teaser.caption}
            </figcaption>
          </figure>
          <figure className="loop-fig">
            <div ref={sysRef} className="loop-set">
              {SYSTEM_LOOPS.map((k) => (
                <LoopVideo key={k} src={`media/systems/${k}/film.mp4`} poster={`media/systems/${k}/poster.jpg`} playing={sysIn && !reduced} />
              ))}
            </div>
            <figcaption>
              <strong>{sys.title}</strong> {sys.caption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function Brand() {
  const b = content.brand;
  const fonts: Record<string, string> = { Archivo: "var(--font-display)", Newsreader: "var(--font-editorial)", Inter: "var(--font-ui)" };
  return (
    <section id="brand" className="section" data-step>
      <div className="wrap">
        <Head text={b.headline} line={b.line} />
        <div className="brand-grid">
          <Media className="brand-mark">
            <Panel>
              <div className="mark-tile">
                <img src={asset("media/brand/convenium-density-ramp-mark.svg")} alt="" />
              </div>
              <h3 className="h3">{b.mark.title}</h3>
              <p className="body">{b.mark.body}</p>
            </Panel>
          </Media>
          <Panel as="ul" className="swatches" data-reveal="block">
            {b.colors.map((c) => (
              <li key={c.hex} className="swatch">
                <span className="chip-swatch" style={{ background: c.hex }} aria-hidden="true" />
                <strong>{c.name}</strong>
                <code>{c.hex}</code>
                <span>{c.use}</span>
              </li>
            ))}
          </Panel>
          <Panel as="ul" className="rows type-list" data-reveal="block">
            {b.type.map((t) => (
              <li key={t.name}>
                <span className="type-sample" style={{ fontFamily: fonts[t.name] }}>{t.name}</span>
                <span>{t.use}</span>
              </li>
            ))}
          </Panel>
        </div>
        <Block as="p" className="note">{b.art}</Block>
      </div>
    </section>
  );
}

export function Academy() {
  const a = content.academy;
  return (
    <section id="academy" className="section" data-step>
      <div className="wrap">
        <Panel className="academy" data-reveal="block">
          <img className="academy-bg" src={asset("media/art/convenium-academy-1280.webp")} alt="" loading="lazy" />
          <div className="academy-body">
            <StatusChip state={a.state} />
            <h2 className="h2">{a.headline}</h2>
            <ol className="academy-lines">
              {a.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ol>
          </div>
        </Panel>
      </div>
    </section>
  );
}

export function Roadmap() {
  const r = content.roadmap;
  const cols = [r.now, r.next, r.later];
  return (
    <section id="roadmap" className="section" data-step>
      <div className="wrap">
        <Head text={r.headline} />
        <ol className="grid grid-3">
          {cols.map((c, i) => (
            <Panel as="li" key={c.title} className="card" data-reveal="block" data-now={i === 0 || undefined}>
              <h3 className="h3">{c.title}</h3>
              <ul className="rows">
                {c.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </Panel>
          ))}
        </ol>
        <Block as="p" className="note">{r.note}</Block>
      </div>
    </section>
  );
}

export function Traction() {
  const t = content.traction;
  if (!t.confirmed) return null;
  return (
    <section id="traction" className="section" data-step>
      <div className="wrap">
        <Head text={t.headline} />
        <ul className="grid grid-3">
          {t.items.map((i) => (
            <Panel as="li" key={i.label} className="card" data-reveal="block">
              <strong className="stat">{i.value}</strong>
              <span className="body">{i.label}</span>
            </Panel>
          ))}
        </ul>
        <p className="cap">{t.asOf}</p>
      </div>
    </section>
  );
}

export function About() {
  const a = content.about;
  return (
    <section id="about" className="section" data-step>
      <div className="wrap about-grid">
        <Media className="portrait">
          <Panel>
            <img src={asset("media/people/rustam-portrait.webp")} alt={a.name} loading="lazy" />
          </Panel>
        </Media>
        <div className="stack">
          <Head text={a.headline} />
          <Block as="p" className="about-role">
            <strong>{a.name}</strong> {a.role}
          </Block>
          {a.paragraphs.map((p) => (
            <Block as="p" key={p} className="body">{p}</Block>
          ))}
          <Panel className="cofounder" data-reveal="block">
            <img src={asset("media/people/marija-portrait.webp")} alt={a.cofounder.name} loading="lazy" />
            <p>
              <strong>{a.cofounder.name}</strong> {a.cofounder.role}
              <br />
              {a.cofounder.line}
            </p>
          </Panel>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const c = content.contact;
  return (
    <section id="contact" className="section contact" data-step>
      <div className="wrap">
        <Panel className="contact-panel" data-reveal="block">
          <h2 className="h2">{c.headline}</h2>
          <p className="sec-line">{c.line}</p>
          <div className="contact-links">
            {c.email && <LinkButton variant="primary" href={`mailto:${c.email}`}>{c.emailLabel}</LinkButton>}
            <LinkButton variant={c.email ? "secondary" : "primary"} href={c.site} target="_blank" rel="noopener noreferrer">
              {c.siteLabel}
            </LinkButton>
          </div>
        </Panel>
      </div>
    </section>
  );
}
