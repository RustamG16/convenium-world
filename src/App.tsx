import { useCallback, useEffect, useState } from "react";
import { SmoothScroll } from "./motion/SmoothScroll";
import { Reveals } from "./motion/Reveals";
import { Journey } from "./journey/Journey";
import { UniverseList } from "./universe/UniverseList";
import { hasWebGL, useMedia, useReducedMotion } from "./hooks";
import { usePresenter } from "./presenter";
import { About, Academy, Agents, Brand, Connect, Contact, Ecosystem, Idea, Roadmap, Showreel, Traction } from "./sections/Sections";

export default function App() {
  const reduced = useReducedMotion();
  const narrow = useMedia("(max-width: 767px)");
  const use3d = hasWebGL() && !reduced && !narrow;
  const [mode, setMode] = useState<"intro" | "map">("intro");
  const onMode = useCallback((m: "intro" | "map") => setMode(m), []);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
  }, [mode]);

  usePresenter();

  return (
    <SmoothScroll>
      <main id="main">
        <Journey onMode={onMode} use3d={use3d} />
        {!use3d && <UniverseList />}
        <Idea />
        <Ecosystem />
        <Connect />
        <Agents />
        <Showreel />
        <Brand />
        <Academy />
        <Roadmap />
        <Traction />
        <About />
        <Contact />
      </main>
      <Reveals />
    </SmoothScroll>
  );
}
