import { content } from "./content";
import { SmoothScroll } from "./motion/SmoothScroll";
import { Reveals } from "./motion/Reveals";
import { HeroMotion } from "./motion/HeroMotion";
import { LinkButton, LogoMark, extProps } from "./ui";
import { Hero } from "./sections/Hero";
import { Systems } from "./sections/Systems";
import { Packages } from "./sections/Packages";
import { Examples } from "./sections/Examples";
import { Ecosystem } from "./sections/Ecosystem";
import { AiContent } from "./sections/AiContent";
import { HowItWorks } from "./sections/HowItWorks";
import { UniverseWindow } from "./sections/UniverseWindow";
import { Why } from "./sections/Why";
import { Founders } from "./sections/Founders";
import { Marquee } from "./sections/Marquee";
import { Interactions } from "./motion/Interactions";

const Wordmark = () => <a href="#top" className="wordmark"><LogoMark size={20} />{content.footer.wordmark}<i>.</i></a>;

export default function App() {
  const n = content.nav;
  return (
    <SmoothScroll>
      <div className="page-bg" aria-hidden="true" />
      <header className="topbar glass">
        <div className="topbar-in">
          <Wordmark />
          <nav className="topnav" aria-label="Sections">
            {n.links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
            <LinkButton variant="primary" small href={n.cta.href} {...extProps(n.cta.href)}>{n.cta.label}</LinkButton>
          </nav>
        </div>
      </header>
      <main id="main">
        <Hero />
        <Systems />
        <Packages />
        <Marquee />
        <Examples />
        <Ecosystem />
        <AiContent />
        <HowItWorks />
        <UniverseWindow />
        <Why />
        <Founders />
      </main>
      <footer className="footer"><Wordmark /><span>{content.footer.text}</span></footer>
      <HeroMotion />
      <Reveals />
      <Interactions />
    </SmoothScroll>
  );
}
