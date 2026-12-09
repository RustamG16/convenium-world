import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { content } from "../content";
import { gsap } from "../motion/gsap";
import { Chip, LinkButton, SectionHead } from "../ui";

export function Examples() {
  const e = content.examples;
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const cur = e.items[active];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".ex-window", {
          opacity: 0, y: 30, transformPerspective: 1600, rotationX: 8, transformOrigin: "50% 100%", duration: 1.1, ease: "expo.out",
          scrollTrigger: { trigger: ".ex-window", start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const onKey = (ev: KeyboardEvent) => {
    if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
    const n = (active + (ev.key === "ArrowRight" ? 1 : e.items.length - 1)) % e.items.length;
    setActive(n);
    root.current?.querySelectorAll<HTMLElement>('[role="tab"]')[n]?.focus();
  };

  return (
    <section id="examples" className="sec" aria-labelledby="h-examples">
      <SectionHead id="h-examples" eyebrow={e.eyebrow} title={e.title} />
      <div ref={root}>
        <div className="ex-tabs" role="tablist" aria-label={e.title} onKeyDown={onKey} data-reveal="block">
          {e.items.map((it, i) => (
            <button key={it.name} role="tab" id={`ex-tab-${i}`} aria-selected={i === active} aria-controls="ex-panel" tabIndex={i === active ? 0 : -1} className="ex-tab" onClick={() => setActive(i)}>
              {it.name}
            </button>
          ))}
        </div>
        <div className="ex-window glass" id="ex-panel" role="tabpanel" aria-labelledby={`ex-tab-${active}`}>
          <div className="shot-bar">
            <span className="dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="url">{cur.host}</span>
            <Chip tone={cur.name === "HomeRizz" ? "accent" : "neutral"}>{cur.chip}</Chip>
            <LinkButton small href={cur.href} target="_blank" rel="noreferrer noopener">{e.action}: {cur.name}<ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" /></LinkButton>
          </div>
          <div className="ex-stage">
            {e.items.map((it, i) => (
              <img key={it.name} className="ex-shot" data-on={i === active} src={it.image} alt="" width={2880} height={1800} loading={i === 0 ? "eager" : "lazy"} decoding="async" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
