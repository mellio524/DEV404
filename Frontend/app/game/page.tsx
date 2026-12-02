import type { Metadata } from "next";
import { GameCutscenes } from "../components/GameCutscenes";
import { GameFighters } from "../components/GameFighters";

const title = "DEVPOOL: Sound of Combat | Coming Early 2027";
const description = "Enter the Sandman's dream world in DEVPOOL: Sound of Combat. Third-person adventure, arcade fighting, Nightmare, J.O.S.H, and the Null Director. Targeting early 2027.";
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: "/game" },
  keywords: ["DEVPOOL", "Sound of Combat", "DEV Studios game", "third-person fighting game", "arcade combat", "music video cutscenes", "Nightmare", "Sandman", "The Null Director", "J.O.S.H"],
  openGraph: { title, description, url: "https://dev-404.com/game", type: "website", images: [{ url: "/dev404/combat-hero-clean.png", alt: "DEVPOOL: Sound of Combat dream city artwork" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/dev404/combat-hero-clean.png"] },
};
const gameSchema = {
  "@context": "https://schema.org", "@type": "VideoGame", "@id": "https://dev-404.com/game#game",
  name: "DEVPOOL: Sound of Combat", url: "https://dev-404.com/game", description,
  image: "https://dev-404.com/dev404/combat-hero-clean.png",
  genre: ["Action", "Fighting"],
  creator: { "@type": "Organization", name: "DEV Studios", url: "https://dev-404.com/studios" },
  subjectOf: [
    { "@type": "CreativeWork", name: "The Null Director - prerelease cutscene", url: "https://youtu.be/jphoDSUouZo" },
    { "@type": "CreativeWork", name: "DEVPOOL - Night Fall - prerelease cutscene", url: "https://youtu.be/BrD7vTBC25Q" },
  ],
};

export default function GamePage() {
  return (
    <main className="combat-page combat-concept">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gameSchema) }} />
      <section className="combat-hero" aria-labelledby="combat-title">
        <picture className="combat-hero-picture"><source media="(max-width: 860px)" srcSet="/dev404/combat-hero-mobile.webp" /><img className="combat-hero-art" src="/dev404/combat-hero-clean.png" alt="DEVPOOL ready to fight in a fractured dream city" fetchPriority="high" /></picture>
        <div className="combat-hero-copy">
          <p className="combat-eyebrow">DEV Studios / In development</p>
          <h1 id="combat-title">DEVPOOL<span>Sound of Combat</span></h1>
          <p className="combat-hook">Break the dream.<br />Bring the fight.</p>
          <p>Third-person action. Arcade combat. A story told in music.</p>
          <div className="combat-hero-actions"><a className="combat-primary" href="#cutscenes">Watch cutscenes</a><a className="combat-secondary" href="#explore">Explore the game</a></div>
          <p className="combat-target">Targeting early 2027</p>
        </div>
      </section>
      <nav className="combat-steps combat-wrap" aria-label="Explore Sound of Combat"><a href="#explore">Explore the dream</a><a href="#fighters">Enter the arena</a><a href="#cutscenes">Feel the sound</a></nav>
      <section id="explore" className="combat-modes combat-wrap" aria-labelledby="modes-title">
        <h2 id="modes-title">One world. Two ways to fight.</h2>
        <p className="combat-section-intro">Run through the dream. Face it head-on.</p>
        <div className="combat-mode-grid">
          <article><img src="/dev404/combat-hero-clean.png" alt="The fractured city of DEVPOOL's dream-world adventure" loading="lazy" /><h3>Story adventure</h3><p>Follow DEVPOOL into the world created by the Sandman. Fight for his friends through third-person exploration and a story carried by cinematic music-video cutscenes.</p></article>
          <article><img src="https://i.ytimg.com/vi/jphoDSUouZo/maxresdefault.jpg" alt="The Null Director prerelease cinematic artwork" loading="lazy" /><h3>Arcade combat</h3><p>Face Nightmare, J.O.S.H, the Null Director, and more. The dream's journey meets the head-on impact of arcade-style fighting.</p></article>
        </div>
      </section>
      <section id="fighters" className="combat-fighters combat-wrap" aria-labelledby="foes-title">
        <div className="combat-section-heading"><h2 id="foes-title">Meet your nightmares.</h2><a href="#fighter-lineup">Explore the fighters</a></div>
        <div id="fighter-lineup"><GameFighters /></div>
      </section>
      <section id="cutscenes" className="combat-cutscenes combat-wrap" aria-labelledby="scenes-title">
        <h2 id="scenes-title">The story has a sound.</h2>
        <GameCutscenes />
      </section>
      <section id="release" className="combat-release" aria-labelledby="release-title">
        <img src="/dev404/combat-hero-clean.png" alt="" loading="lazy" />
        <div className="combat-wrap"><h2 id="release-title">The next chapter is playable.</h2><p>Targeting early 2027.<br />In development at DEV Studios.</p><a className="combat-primary" href="https://www.youtube.com/@DEV_STUDIOS_404" target="_blank" rel="noreferrer">Follow development</a>
          <dl className="combat-platforms"><div><dt>Windows PC</dt><dd>Planned</dd></div><div><dt>Steam</dt><dd>Planned release</dd></div><div><dt>Epic Games Store</dt><dd>Planned release</dd></div><div><dt>PlayStation</dt><dd>Approval pending</dd></div></dl>
          <p className="combat-release-note">Release timing and platforms are subject to change. Store pages will be shared when confirmed.</p>
        </div>
      </section>
      <div className="combat-studio-signature">DEV Studios</div>
    </main>
  );
}
