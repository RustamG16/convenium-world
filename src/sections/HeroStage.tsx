import { Component, lazy, Suspense, useCallback, useState, type ReactNode } from "react";
import { content } from "../content";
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

/** Hero right half: still image always; the 3D scene replaces it once loaded (no WebGL or error: the still stays). */
export function HeroStage() {
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onError = useCallback(() => setFailed(true), []);
  const use3d = !failed && hasWebGL();
  return (
    <div className="hero-stage glass" data-hero="stage">
      <img className="hero-still" src={content.hero.still} alt="" style={{ opacity: ready ? 0 : 1, transition: "opacity 600ms var(--ease-out)" }} />
      {use3d && (
        <Boundary onError={onError}>
          <Suspense fallback={null}>
            <HeroScene reduced={reduced} onReady={onReady} />
          </Suspense>
        </Boundary>
      )}
    </div>
  );
}
