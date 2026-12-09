import { useEffect, useRef, useState, type RefObject } from "react";
import { asset, useReducedMotion } from "../hooks";

/** Poster first; the clip plays on top only while in view, never under reduced motion or Save-Data. */
export function LoopVideo({ src, poster, playing, className = "" }: { src: string; poster: string; playing: boolean; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v || failed || reduced) return;
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    if (playing) v.play().then(() => setStarted(true)).catch(() => {});
    else {
      v.pause();
      setStarted(false);
    }
  }, [playing, failed, reduced]);
  return (
    <div className={`loop ${className}`} aria-hidden="true">
      <img src={asset(poster)} alt="" loading="lazy" />
      {!failed && <video ref={ref} src={asset(src)} muted loop playsInline preload="none" tabIndex={-1} data-playing={started || undefined} onError={() => setFailed(true)} />}
    </div>
  );
}

export function useInView(ref: RefObject<HTMLElement | null>, threshold = 0.4, margin = "0px") {
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setV(e.isIntersecting && (e.intersectionRatio >= threshold || threshold === 0)), { threshold: [0, threshold, 1], rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, margin]);
  return v;
}
