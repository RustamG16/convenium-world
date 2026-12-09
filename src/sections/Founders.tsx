import { content } from "../content";
import { LinkButton, SectionHead, extProps } from "../ui";

export function Founders() {
  const f = content.founders;
  return (
    <section id="founders" className="sec" aria-labelledby="h-founders">
      <SectionHead id="h-founders" eyebrow={f.eyebrow} title={f.title} line={f.line} />
      <div className="founders-row" data-reveal="block">
        <div className="people">
          {f.people.map((p) => (
            <div key={p.name} className="person panel">
              <img src={p.image} alt="" loading="lazy" />
              <span>{p.name}</span>
            </div>
          ))}
        </div>
        <img className="icon-accent" src={content.founderIcon} alt="" width={96} height={96} loading="lazy" decoding="async" />
        <LinkButton variant="primary" href={f.contact.href} {...extProps(f.contact.href)}>{f.contact.label}</LinkButton>
      </div>
    </section>
  );
}
