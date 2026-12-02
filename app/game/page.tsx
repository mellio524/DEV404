import type { Metadata } from "next";
import { GameCutscenes } from "../components/GameCutscenes";

const title = "DEVPOOL: Sound of Combat | Coming Early 2027";
const description = "Enter the Sandman's dream world in DEVPOOL: Sound of Combat. Third-person action meets arcade fighting and cinematic music-video cutscenes. Targeting early 2027.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/game" },
  keywords: ["DEVPOOL", "Sound of Combat", "DEV Studios game", "third-person fighting game", "arcade combat", "music video cutscenes", "Sandman", "The Null Director", "J.O.S.H"],
  openGraph: {
    title, description, url: "https://dev-404.com/game", type: "website",
    images: [{ url: "/dev404/devpool-game-menu.png", width: 1672, height: 941, alt: "DEVPOOL: Sound of Combat prerelease menu artwork" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/dev404/devpool-game-menu.png"] },
};

const gameSchema = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  "@id": "https://dev-404.com/game#game",
  name: "DEVPOOL: Sound of Combat",
  url: "https://dev-404.com/game",
  description,
  image: "https://dev-404.com/dev404/devpool-game-menu.png",
  genre: ["Action", "Fighting"],
  creator: { "@type": "Organization", name: "DEV Studios", url: "https://dev-404.com/studios" },
  trailer: [
    { "@type": "CreativeWork", name: "The Null Director - prerelease cutscene", url: "https://youtu.be/jphoDSUouZo" },
    { "@type": "CreativeWork", name: "DEVPOOL - Night Fall - prerelease cutscene", url: "https://youtu.be/BrD7vTBC25Q" },
  ],
};

export default function GamePage() {
  return (
    <main className="combat-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gameSchema) }} />
      <section className="combat-hero" aria-labelledby="combat-title">
        <img className="combat-hero-art" src="/dev404/devpool-game-menu.png" alt="DEVPOOL in a shattered dream city, from the Sound of Combat prerelease menu" fetchPriority="high" />
        <div className="combat-hero-copy">
          <p className="combat-eyebrow">DEV Studios presents / In development</p>
          <h1 id="combat-title">DEVPOOL:<br /><span>Sound of Combat</span></h1>
          <p className="combat-hook">Break the dream.<br />Bring the fight.</p>
          <p>Third-person action. Arcade-style fighting. A story told in music.</p>
          <div className="combat-hero-actions">
            <a className="combat-primary" href="#cutscenes">Watch the cutscenes</a>
            <a className="combat-secondary" href="#release">Early 2027</a>
          </div>
        </div>
        <span className="combat-art-label">Prerelease menu artwork</span>
      </section>

      <div className="combat-ticker" aria-label="Game highlights">
        <span>Third-person action</span><span>Arcade combat</span><span>Music-video storytelling</span>
      </div>

      <section className="combat-story combat-wrap" aria-labelledby="dream-title">
        <div>
          <p className="combat-eyebrow">Inside the Sandman's world</p>
          <h2 id="dream-title">The dream has teeth.<br /><em>Hit back.</em></h2>
        </div>
        <div className="combat-story-copy">
          <p>Follow DEVPOOL into the dream world created by the Sandman, and fight for his friends through a reality that refuses to play fair.</p>
          <p>Face the Sandman, J.O.S.H, the Null Director, and more as third-person play meets the impact of arcade-style fighting. Between confrontations, cinematic music-video cutscenes carry the story forward.</p>
        </div>
      </section>

      <section className="combat-features combat-wrap" aria-label="The Sound of Combat experience">
        <article><span className="combat-line" /><h3>Step into the dream</h3><p>Experience DEVPOOL's journey from a third-person perspective inside the Sandman's world.</p></article>
        <article><span className="combat-line" /><h3>Fight arcade-style</h3><p>Go face to face with the dream's foes in fighting-game confrontations woven into the adventure.</p></article>
        <article><span className="combat-line" /><h3>Let the music tell it</h3><p>Cinematic music-video cutscenes turn the story into something you can hear as well as feel.</p></article>
      </section>

      <section className="combat-enemies" aria-labelledby="foes-title">
        <div className="combat-wrap">
          <p className="combat-eyebrow">On the other side of the fight</p>
          <h2 id="foes-title">Meet your nightmares.</h2>
          <div className="combat-roster"><span>Sandman</span><span>J.O.S.H</span><span>The Null Director</span></div>
          <p>Only a few of the foes standing in DEVPOOL's way.</p>
        </div>
      </section>

      <section id="cutscenes" className="combat-cutscenes combat-wrap" aria-labelledby="scenes-title">
        <div className="combat-section-heading"><div><p className="combat-eyebrow">Before the first fight</p><h2 id="scenes-title">The story has a sound.</h2></div><p>Two prerelease cutscenes.<br />A first look inside the dream.</p></div>
        <GameCutscenes />
      </section>

      <section className="combat-sound combat-wrap" aria-labelledby="sound-title">
        <img src="/dev404/devpool-sound-of-combat.png" alt="DEVPOOL: Sound of Combat original game soundtrack artwork" loading="lazy" />
        <div><p className="combat-eyebrow">Music at the heart of the story</p><h2 id="sound-title">Every fight.<br />Every frame.<br /><em>DEVPOOL.</em></h2><p>Sound of Combat brings music, action, and story into the same world. Get a taste of its cinematic voice in the prerelease cutscenes.</p><a href="#cutscenes" className="combat-secondary">Explore the cutscenes</a></div>
      </section>

      <section id="release" className="combat-release" aria-labelledby="release-title">
        <div className="combat-wrap">
          <p className="combat-eyebrow">The next chapter is playable</p><h2 id="release-title">Targeting early 2027.</h2>
          <p>In development at DEV Studios.</p>
          <dl className="combat-platforms"><div><dt>Windows PC</dt><dd>Planned</dd></div><div><dt>Steam</dt><dd>Planned release</dd></div><div><dt>Epic Games Store</dt><dd>Planned release</dd></div><div><dt>PlayStation</dt><dd>Under consideration / Approval pending</dd></div></dl>
          <p className="combat-release-note">Release timing and platforms are subject to change. Store pages and availability will be announced when confirmed.</p>
          <a className="combat-primary" href="https://www.youtube.com/@DEV_STUDIOS_404" target="_blank" rel="noreferrer">Follow DEV Studios on YouTube</a>
        </div>
      </section>
    </main>
  );
}
