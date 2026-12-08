import { useEffect } from "react";
import { scrollToTarget } from "./motion/SmoothScroll";

const BEAT_STOPS = [0, 0.14, 0.42, 0.7, 1];

/** Presenter mode: arrows / Page keys step beat by beat through the journey, then section by section. F = fullscreen. */
export function usePresenter() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (/^(INPUT|TEXTAREA|SELECT|VIDEO)$/.test(t.tagName) || t.isContentEditable)) return;

      if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        if (document.fullscreenElement) void document.exitFullscreen();
        else void document.documentElement.requestFullscreen?.().catch(() => {});
        return;
      }
      const down = e.key === "ArrowDown" || e.key === "PageDown";
      const up = e.key === "ArrowUp" || e.key === "PageUp";
      if (!down && !up) return;
      if (document.documentElement.style.overflow === "hidden") return; // handover running
      e.preventDefault();
      const dir = down ? 1 : -1;
      const runway = document.getElementById("universe");
      const intro = document.documentElement.dataset.mode === "intro" && runway && !runway.hasAttribute("data-collapsed");

      if (intro && runway) {
        const total = runway.offsetHeight - window.innerHeight;
        const p = window.scrollY / total;
        let target: number | undefined;
        if (dir > 0) target = BEAT_STOPS.find((b) => b > p + 0.01);
        else target = [...BEAT_STOPS].reverse().find((b) => b < p - 0.01);
        if (target !== undefined) scrollToTarget(target * total + (target >= 1 ? 2 : 0), { duration: 1.5 });
        return;
      }
      const steps = Array.from(document.querySelectorAll<HTMLElement>("[data-step]"));
      const y = window.scrollY;
      const tops = steps.map((s) => s.getBoundingClientRect().top + y);
      let idx: number;
      if (dir > 0) idx = tops.findIndex((tp) => tp > y + 8);
      else {
        idx = -1;
        for (let i = tops.length - 1; i >= 0; i--) if (tops[i] < y - 8) { idx = i; break; }
      }
      if (idx >= 0) scrollToTarget(Math.max(0, tops[idx]), { duration: 1.1 });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}
