import { useRef, useState } from "react";
import { content, type AppBlock } from "../content";
import { asset, useReducedMotion } from "../hooks";
import { Block, Line, Media } from "../motion/Reveals";
import { Emblem } from "./Emblem";
import { LoopVideo, useInView } from "./LoopVideo";
import { ConnectDiagram } from "./ConnectDiagram";

const Head = ({ text, kicker }: { text: string; kicker?: string }) => (
  <header className="sec-head">
    {kicker && <p className="kicker">{kicker}</p>}
    <h2 className="h-display">
      <Line>{text}</Line>
    </h2>
  </header>
);

export function Idea() {
  const { idea } = content;
  const rows = [idea.problem, idea.answer, idea.audience];
  return (
    <section id="idea" className="section sec-light" data-step>
      <div className="wrap idea-grid">
        <Head text={idea.headline} />
        <ol className="idea-rows">
          {rows.map((r, i) => (
            <Block as="li" key={r.title} className="idea-row">
              <span className="idea-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{r.title}</h3>
              <p className={i === 1 ? "lede" : undefined}>{r.body}</p>
            </Block>
          ))}
        </ol>
      </div>
    </section>
  );
}

function AppRow({ app, index }: { app: AppBlock; index: number }) {
  return (
    <article id={`ecosystem-${app.id}`} className="app-block" data-flip={index % 2 === 1 || undefined} style={{ ["--c" as string]: app.color }} data-step>
      <div className="app-copy">
        <div className="app-top">
          <span className="app-emblem" aria-hidden="true"><Emblem name={app.emblem} /></span>
          <p className="state" data-state={app.state}>{app.state}</p>
        </div>
        <h3 className="app-name"><Line>{app.name}</Line></h3>
        <Block as="p" className="app-head">{app.headline}</Block>
        <Block as="p" className="app-body">{app.body}</Block>
        <Block as="ul" className="app-facts">
          {app.facts.map((f) => (<li key={f}>{f}</li>))}
        </Block>
        {app.href && (
          <Block>
            <a className="btn" href={app.href} target="_blank" rel="noopener noreferrer">
              {app.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </a>
          </Block>
        )}
      </div>
      <Media className="app-shot">
        {app.screenshot[0] ? <img src={asset(app.screenshot[0])} alt={`${app.name} screenshot`} loading="lazy" /> : <span className="app-shot-empty" aria-hidden="true"><Emblem name={app.emblem} /></span>}
      </Media>
    </article>
  );
}

export function Ecosystem() {
  const e = content.ecosystem;
  return (
    <section id="ecosystem" className="section sec-dark" data-step>
      <div className="wrap">
        <Head text={e.headline} />
        <Block as="p" className="sec-line">{e.line}</Block>
      </div>
      <div className="apps">
        {e.apps.map((a, i) => (<AppRow key={a.id} app={a} index={i} />))}
      </div>
    </section>
  );
}

export function Connect() {
  const c = content.connect;
  return (
    <section id="connect" className="section sec-light" data-step>
      <div className="wrap">
        <Head text={c.headline} />
        <div className="connect-grid">
          <Media className="diagram"><ConnectDiagram nodes={c.nodes} /></Media>
          <div>
            <ul className="node-list">
              {c.nodes.map((n) => (
                <Block as="li" key={n.id}><strong>{n.label}</strong><span>{n.line}</span></Block>
              ))}
            </ul>
            <Block as="p" className="connect-p">{c.paragraph}</Block>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Agents() {
  const a = content.agents;
  return (
    <section id="agents" className="section sec-dark" data-step>
      <div className="wrap agents-grid">
        <div>
          <Head text={a.headline} />
          <Block as="p" className="sec-line">{a.intro}</Block>
          <Block as="p" className="agents-note">{a.note}</Block>
        </div>
        <div>
          <Block className="captain">
            <p className="captain-head"><span>{a.example.name}</span><span>{a.example.department}</span></p>
            <ol>
              {a.example.lines.map((l, i) => (<li key={l}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{l}</li>))}
            </ol>
          </Block>
          <ul className="rules">
            {a.rules.map((r) => (<Block as="li" key={r}>{r}</Block>))}
          </ul>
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
    <section id="showreel" className="section sec-dark" data-step>
      <div className="wrap">
        <Head text={s.headline} />
        <Block as="p" className="sec-line">{s.line}</Block>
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
        <p className="cap"><strong>{main.title}</strong> {main.caption}</p>
        <div className="loops">
          <figure ref={teaserRef} className="loop-fig">
            <LoopVideo src={teaser.src} poster={teaser.poster} playing={teaserIn && !reduced} className="loop-wide" />
            <figcaption><strong>{teaser.title}</strong> {teaser.caption}</figcaption>
          </figure>
          <figure className="loop-fig">
            <div ref={sysRef} className="loop-set">
              {SYSTEM_LOOPS.map((k) => (
                <LoopVideo key={k} src={`media/systems/${k}/film.mp4`} poster={`media/systems/${k}/poster.jpg`} playing={sysIn && !reduced} />
              ))}
            </div>
            <figcaption><strong>{sys.title}</strong> {sys.caption}</figcaption>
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
    <section id="brand" className="section sec-light" data-step>
      <div className="wrap">
        <Head text={b.headline} />
        <Block as="p" className="sec-line">{b.line}</Block>
        <div className="brand-grid">
          <Media className="brand-mark">
            <img src={asset("media/brand/convenium-density-ramp-mark.svg")} alt="" />
            <h3>{b.mark.title}</h3>
            <p>{b.mark.body}</p>
          </Media>
          <ul className="swatches">
            {b.colors.map((c) => (
              <Block as="li" key={c.hex} className="swatch">
                <span className="chip" style={{ background: c.hex }} aria-hidden="true" />
                <strong>{c.name}</strong>
                <code>{c.hex}</code>
                <span>{c.use}</span>
              </Block>
            ))}
          </ul>
          <ul className="type-list">
            {b.type.map((t) => (
              <Block as="li" key={t.name}>
                <span className="type-sample" style={{ fontFamily: fonts[t.name] }}>{t.name}</span>
                <span>{t.use}</span>
              </Block>
            ))}
          </ul>
        </div>
        <Block as="p" className="brand-art">{b.art}</Block>
      </div>
    </section>
  );
}

export function Academy() {
  const a = content.academy;
  return (
    <section id="academy" className="section sec-dark academy" data-step>
      <img className="academy-bg" src={asset("media/art/convenium-academy-1280.webp")} alt="" loading="lazy" />
      <div className="wrap">
        <p className="state" data-state={a.state}>{a.state}</p>
        <Head text={a.headline} />
        <ol className="academy-lines">
          {a.lines.map((l) => (<Block as="li" key={l}>{l}</Block>))}
        </ol>
      </div>
    </section>
  );
}

export function Roadmap() {
  const r = content.roadmap;
  const cols = [r.now, r.next, r.later];
  return (
    <section id="roadmap" className="section sec-light" data-step>
      <div className="wrap">
        <Head text={r.headline} />
        <ol className="road">
          {cols.map((c, i) => (
            <Block as="li" key={c.title} className="road-col" >
              <span className="road-dot" data-i={i} aria-hidden="true" />
              <h3>{c.title}</h3>
              <ul>{c.items.map((it) => (<li key={it}>{it}</li>))}</ul>
            </Block>
          ))}
        </ol>
        <Block as="p" className="road-note">{r.note}</Block>
      </div>
    </section>
  );
}

export function Traction() {
  const t = content.traction;
  if (!t.confirmed) return null;
  return (
    <section id="traction" className="section sec-dark" data-step>
      <div className="wrap">
        <Head text={t.headline} />
        <ul className="traction">
          {t.items.map((i) => (<Block as="li" key={i.label}><strong>{i.value}</strong><span>{i.label}</span></Block>))}
        </ul>
        <p className="cap">{t.asOf}</p>
      </div>
    </section>
  );
}

export function About() {
  const a = content.about;
  return (
    <section id="about" className="section sec-light" data-step>
      <div className="wrap about-grid">
        <Media className="portrait">
          <img src={asset("media/people/rustam-portrait.webp")} alt={a.name} loading="lazy" />
        </Media>
        <div>
          <Head text={a.headline} />
          <Block as="p" className="about-role"><strong>{a.name}</strong> {a.role}</Block>
          {a.paragraphs.map((p) => (<Block as="p" key={p} className="about-p">{p}</Block>))}
          <Block className="cofounder">
            <img src={asset("media/people/marija-portrait.webp")} alt={a.cofounder.name} loading="lazy" />
            <p><strong>{a.cofounder.name}</strong> {a.cofounder.role}<br />{a.cofounder.line}</p>
          </Block>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const c = content.contact;
  return (
    <section id="contact" className="section sec-dark contact" data-step>
      <div className="wrap">
        <Head text={c.headline} />
        <Block as="p" className="sec-line">{c.line}</Block>
        <Block className="contact-links">
          {c.email && <a className="btn btn-solid" href={`mailto:${c.email}`}>{c.emailLabel}</a>}
          <a className="btn" href={c.site} target="_blank" rel="noopener noreferrer">{c.siteLabel}</a>
        </Block>
      </div>
    </section>
  );
}
