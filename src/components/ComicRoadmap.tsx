import { Flag, Radio, Rocket } from "lucide-react";
import marsWorld from "@/assets/mars-world.jpg";
import { collectionRoadmap } from "@/lib/collection-roadmap";

export function ComicRoadmap() {
  return <section id="roadmap" className="comic-roadmap" aria-labelledby="roadmap-title">
    <div className="roadmap-inner">
      <header className="roadmap-heading">
        <div><span className="masthead-kicker">MEMEX CORP · MISSION ARCHIVE</span><h2 id="roadmap-title" className="font-display">THE ROADMAP</h2></div>
        <span className="roadmap-edition font-display">FROM THE FIRST SIGNAL<br />TO THE NEXT FRONTIER.</span>
      </header>
      <div className="roadmap-strip">
        <article className="mission-panel mission-launch">
          <img src={marsWorld} alt="An illustrated Martian landscape beneath the stars" loading="lazy" width={1920} height={1088} />
          <div className="mission-top"><span className="mission-number">01 / ORIGIN</span><span className="mission-status"><Flag size={12} /> LAUNCHED</span></div>
          <div className="mission-story"><span className="mission-year font-display">{collectionRoadmap.launchYear}</span><h3 className="font-display">THE FIRST SIGNAL</h3><p>MEMEX CORP launches on Polygon. The story begins.</p></div>
          <span className="mission-sfx font-display">LIFT OFF!</span>
        </article>
        <article className="mission-panel mission-current">
          <img src={marsWorld} alt="The red-planet frontier of the MEMEX CORP comic" loading="lazy" width={1920} height={1088} />
          <div className="mission-top"><span className="mission-number">02 / PRESENT DAY</span><span className="mission-status"><Radio size={12} /> WE ARE HERE</span></div>
          <div className="mission-story"><span className="mission-year font-display">Q{collectionRoadmap.currentQuarter} <small>{collectionRoadmap.currentYear}</small></span><h3 className="font-display">THE STORY IS ALIVE</h3><p>The Mars Chronicles. Original collectibles, one unfolding comic.</p></div>
          <span className="mission-dialogue">“The transmission<br />continues…”</span>
        </article>
        <article className="mission-panel mission-future">
          <div className="mission-top"><span className="mission-number">03 / NEXT CHAPTER</span><span className="mission-status"><Rocket size={12} /> TO BE ANNOUNCED</span></div>
          <span className="mission-question font-display" aria-hidden="true">?</span>
          <div className="mission-story"><span className="mission-year font-display">BEYOND</span><h3 className="font-display">UNCHARTED TERRITORY</h3><p>Future milestones and dates await announcement.</p></div>
        </article>
      </div>
      <footer className="roadmap-footer"><span>LAUNCHED {collectionRoadmap.launchYear} · POLYGON</span><span className="font-display">TO BE CONTINUED…</span><span>MEMEX COMICS GROUP / MISSION LOG</span></footer>
    </div>
  </section>;
}