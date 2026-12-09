import { useCallback, useEffect, useState } from "react";
import { SmoothScroll } from "./motion/SmoothScroll";
import { Reveals } from "./motion/Reveals";
import { Journey } from "./journey/Journey";
import { UniverseWindow } from "./universe/UniverseWindow";
import { hasWebGL, useMedia, useReducedMotion } from "./hooks";
import { usePresenter } from "./presenter";
import { About, Academy, Agents, Brand, Connect, Contact, Ecosystem, Roadmap, Showreel, Traction } from "./sections/Sections";
import { SectionIndex } from "./sections/SectionIndex";
import { Ask, BusinessModel, Company, Faq, GoToMarket, HowItWorks, Market, Problem, Risks, Summary, WhyUs } from "./sections/Pitch";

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
        <Journey onMode={onMode} />
        <Summary />
        <UniverseWindow use3d={use3d} />
        <Problem />
        <Market />
        <HowItWorks />
        <Ecosystem />
        <Connect />
        <Agents />
        <BusinessModel />
        <GoToMarket />
        <WhyUs />
        <Showreel />
        <Brand />
        <Academy />
        <Roadmap />
        <Risks />
        <Company />
        <Traction />
        <About />
        <Ask />
        <Faq />
        <Contact />
      </main>
      <Reveals />
      <SectionIndex />
    </SmoothScroll>
  );
}
