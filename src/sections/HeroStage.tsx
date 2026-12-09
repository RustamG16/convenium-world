import { Component, lazy, Suspense, useCallback, useState, type ReactNode } from "react";
import { hasWebGL, useReducedMotion } from "../hooks";

const HeroScene = lazy(() => import("../three/HeroScene"));

class Boundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** Transparent full-bleed canvas over the backdrop image. No WebGL or an error: the backdrop alone stays. */
export function HeroStage() {
  const reduced = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const onReady = useCallback(() => {}, []);
  const onError = useCallback(() => setFailed(true), []);
  if (failed || !hasWebGL()) return null;
  return (
    <div className="hero-stage" data-hero="stage" aria-hidden="true">
      <Boundary onError={onError}>
        <Suspense fallback={null}>
          <HeroScene reduced={reduced} onReady={onReady} />
        </Suspense>
      </Boundary>
    </div>
  );
}
