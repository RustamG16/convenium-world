import { useEffect, useState } from "react";
import { content } from "../content";
import { ui } from "../chrome";
import { scrollToTarget } from "../motion/SmoothScroll";

/** Short labels for the index (interface chrome); ids come from content so they never drift. */
const INDEX: { id: string; label: string }[] = [
  { id: "universe", label: "Film" },
  { id: content.summary.id, label: "Summary" },
  { id: content.universeWindow.id, label: "Universe" },
  { id: content.problem.id, label: "Problem" },
  { id: content.market.id, label: "Market" },
  { id: content.howItWorks.id, label: "How it works" },
  { id: "ecosystem", label: "Ecosystem" },
  { id: "connect", label: "Connect" },
  { id: "agents", label: "Agents" },
  { id: content.businessModel.id, label: "Business model" },
  { id: content.goToMarket.id, label: "Go to market" },
  { id: content.whyUs.id, label: "Why us" },
  { id: "showreel", label: "Showreel" },
  { id: "brand", label: "Brand" },
  { id: "academy", label: "Academy" },
  { id: "roadmap", label: "Roadmap" },
  { id: content.risks.id, label: "Risks" },
  { id: content.company.id, label: "Company" },
  { id: "about", label: "About" },
  { id: content.ask.id, label: "The ask" },
  { id: content.faq.id, label: "FAQ" },
  { id: "contact", label: "Contact" },
];

/** Sticky section index: dots on the right edge (desktop), the current one marked, click jumps. */
export function SectionIndex() {
  const [active, setActive] = useState("universe");
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      let cur = INDEX[0].id;
      for (const s of INDEX) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) cur = s.id;
      }
      setActive(cur);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <nav className="section-index" aria-label={ui.sectionsAria}>
      <ol>
        {INDEX.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? "location" : undefined}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(s.id);
                if (el) scrollToTarget(el);
              }}
            >
              <span className="si-label">{s.label}</span>
              <span className="si-dot" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
