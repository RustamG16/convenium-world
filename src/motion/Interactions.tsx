import { useGSAP } from "@gsap/react";
import { useEffect } from "react";
import { gsap } from "./gsap";

/** Delegated pointer light on cards, section heading word reveals, and the package connector draw. */
export function Interactions() {
  useEffect(() => {
    let raf = 0;
    let ev: PointerEvent | null = null;
    const apply = () => {
      raf = 0;
      const card = (ev?.target as HTMLElement | null)?.closest?.<HTMLElement>(".app-card");
      if (!card || !ev) return;
      const r = card.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const y = ev.clientY - r.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      card.style.setProperty("--tx", `${((x / r.width - 0.5) * 12).toFixed(2)}deg`);
      card.style.setProperty("--ty", `${((0.5 - y / r.height) * 12).toFixed(2)}deg`);
    };
    const move = (e: PointerEvent) => {
      ev = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => {
      document.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".h2").forEach((h) => {
        const words = h.querySelectorAll("[data-w]");
        if (!words.length) return;
        gsap.fromTo(words, { yPercent: 110 }, {
          yPercent: 0, duration: 0.8, stagger: 0.04, ease: "expo.out", immediateRender: true,
          scrollTrigger: { trigger: h, start: "top 88%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((d) => {
        gsap.fromTo(d, { scaleY: 0 }, {
          scaleY: 1, duration: 1.4, ease: "power2.inOut", transformOrigin: "50% 0%", immediateRender: true,
          scrollTrigger: { trigger: d, start: "top 85%", once: true },
        });
      });
    });
    return () => mm.revert();
  }, []);
  return null;
}
