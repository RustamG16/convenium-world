import { content } from "../content";

/** Hero right half: the still image (also the no-WebGL fallback). */
export function HeroStage() {
  return (
    <div className="hero-stage glass" data-hero="stage">
      <img className="hero-still" src={content.hero.still} alt="" />
    </div>
  );
}
