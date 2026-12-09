import { content } from "../content";
import { SectionHead } from "../ui";

export function AiContent() {
  const a = content.aiContent;
  if (a.videos.length === 0) return null;
  return (
    <section id="ai-content" className="sec" aria-labelledby="h-ai">
      <SectionHead id="h-ai" eyebrow={a.eyebrow} title={a.title} />
      <div className="videos">
        {a.videos.map((v) => (
          <video key={v} src={v} controls muted loop playsInline preload="metadata" data-reveal="block" />
        ))}
      </div>
    </section>
  );
}
