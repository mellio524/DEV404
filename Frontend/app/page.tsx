import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { HomeRecommendations } from "./components/HomeRecommendations";
import { PageLoopVideo } from "./components/PageLoopVideo";
import { aureliaPlaylist, devpoolPlaylist } from "./data";

const siteUrl = "https://dev-404.com";
const homeTitle = "DEV 404, DEVPOOL & AURELIA | Music, Videos & Sound of Combat";
const homeDescription =
  "Explore DEV 404 music, AURELIA videos, and DEVPOOL: Sound of Combat, the upcoming third-person arcade fighting game from DEV Studios targeting early 2027.";
const gameUrl = `${siteUrl}/game`;
const gameCutscenes = [
  { name: "The Null Director", id: "jphoDSUouZo" },
  { name: "DEVPOOL - Night Fall", id: "BrD7vTBC25Q" },
];
const featuredVideos = [
  { playlist: devpoolPlaylist, creator: `${siteUrl}/#artist` },
  { playlist: aureliaPlaylist, creator: `${siteUrl}/aurelia#artist` },
].map(({ playlist, creator }) => ({
  "@type": "CreativeWork",
  "@id": `https://www.youtube.com/watch?v=${playlist.videos[0].id}`,
  name: `${playlist.artist} - ${playlist.videos[0].title}`,
  url: `https://www.youtube.com/watch?v=${playlist.videos[0].id}&list=${playlist.id}`,
  image: `https://i.ytimg.com/vi/${playlist.videos[0].id}/hqdefault.jpg`,
  creator: { "@id": creator },
}));

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  keywords: [
    "DEV 404", "DEV Studios", "DEVPOOL", "DEVPOOL videos", "DEVPOOL musical comedy",
    "DEVPOOL The Sandman", "AURELIA", "AURELIA music", "AURELIA videos",
    "AURELIA Liminal Spaces", "AURELIA The Place Between", "official YouTube playlists",
    "Lucid Dreams", "Gate Keepers", "music videos", "visual storytelling",
    "DEVPOOL: Sound of Combat", "DEVPOOL game", "Sound of Combat game",
    "third-person fighting game", "arcade fighting", "cinematic music-video cutscenes",
    "DEV Studios games", "The Null Director", "DEVPOOL Night Fall", "upcoming games 2027",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: siteUrl,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "DEV 404 official artist site",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: ["/og.png"],
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "DEV 404",
      url: siteUrl,
      description: homeDescription,
      inLanguage: "en-US",
      publisher: {
        "@id": `${siteUrl}/#artist`,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: "https://www.youtube.com/@DEV_Music_404/search?query={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "MusicGroup",
      "@id": `${siteUrl}/#artist`,
      name: "DEV 404",
      alternateName: ["DEV Music 404", "DEV_Music_404"],
      url: siteUrl,
      image: `${siteUrl}/og.png`,
      description:
        "DEV 404 is an independent music and visual artist using sound, video, technology, memory, dreams, and digital art to build a signal-fractured creative universe.",
      genre: ["Experimental music", "Alternative music", "Visual music", "Electronic music"],
      sameAs: [
        "https://www.youtube.com/@DEV_Music_404",
        "https://open.spotify.com/artist/7lvmTahHl3ViENKZrWjsG4",
        "https://www.facebook.com/profile.php?id=61578195951086",
        "https://x.com/dev_40435715",
      ],
      album: [
        {
          "@type": "MusicAlbum",
          name: "LUCID DREAMS",
          url: "https://www.youtube.com/playlist?list=OLAK5uy_noN2bhedpcNRpeYLL-mXgCZskcnUPxWlo",
        },
        {
          "@type": "MusicAlbum",
          name: "Gate Keepers",
          url: "https://www.youtube.com/playlist?list=OLAK5uy_miz4J2_gqMMhFXhapXzD3OHN1mEWd-WaY",
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#home`,
      url: siteUrl,
      name: homeTitle,
      description: homeDescription,
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      about: [
        { "@id": `${siteUrl}/#artist` },
        { "@id": `${siteUrl}/devpool#series` },
        { "@id": `${siteUrl}/aurelia#artist` },
        { "@id": `${gameUrl}#game` },
      ],
      relatedLink: [gameUrl, ...gameCutscenes.map((scene) => `https://youtu.be/${scene.id}`), devpoolPlaylist.url, aureliaPlaylist.url, ...featuredVideos.map((video) => video.url)],
      mentions: featuredVideos.map((video) => ({ "@id": video["@id"] })),
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${siteUrl}/og.png`,
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
        ],
      },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/aurelia#artist`,
      name: "AURELIA",
      url: `${siteUrl}/aurelia`,
      image: `${siteUrl}/dev404/aurelia-profile.png`,
      description: "A creative spirit, full stack developer, musician, poet, and storyteller at DEV Studios.",
      knowsAbout: ["Music", "Poetry", "Storytelling", "Full stack development"],
    },
    {
      "@type": "CreativeWorkSeries",
      "@id": `${siteUrl}/devpool#series`,
      name: "DEVPOOL",
      url: `${siteUrl}/devpool`,
      image: `${siteUrl}/dev404/devpool-background.png`,
      description: "DEV 404's musical comedy series with comic-book chaos and fourth-wall humor.",
      creator: { "@id": `${siteUrl}/#artist` },
      hasPart: { "@id": featuredVideos[0]["@id"] },
    },
    ...[
      { playlist: devpoolPlaylist, creator: `${siteUrl}/#artist` },
      { playlist: aureliaPlaylist, creator: `${siteUrl}/aurelia#artist` },
    ].map(({ playlist, creator }) => ({
      "@type": "CreativeWork",
      "@id": playlist.url,
      name: `${playlist.artist} official YouTube playlist`,
      url: playlist.url,
      creator: { "@id": creator },
      hasPart: featuredVideos.filter((video) => video.creator["@id"] === creator).map((video) => ({ "@id": video["@id"] })),
    })),
    ...featuredVideos,
    {
      "@type": "VideoGame",
      "@id": `${gameUrl}#game`,
      name: "DEVPOOL: Sound of Combat",
      url: gameUrl,
      image: `${siteUrl}/dev404/devpool-game-menu.png`,
      description: "An upcoming DEV Studios game combining third-person action, arcade fighting, and cinematic music-video cutscenes in the Sandman's dream world. In development, targeting early 2027.",
      genre: ["Action", "Fighting"],
      creator: { "@type": "Organization", name: "DEV Studios", url: `${siteUrl}/studios` },
      subjectOf: gameCutscenes.map((scene) => ({
        "@type": "CreativeWork",
        name: `${scene.name} - Sound of Combat prerelease cutscene`,
        url: `https://youtu.be/${scene.id}`,
        image: `https://i.ytimg.com/vi/${scene.id}/hqdefault.jpg`,
      })),
    },
  ],
};

export default function Home() {
  return (
    <main
      className="ref-page ref-home"
      style={{ "--page-bg": "url('/dev404/bg-home-fit.png')" } as CSSProperties}
    >
      <PageLoopVideo poster="/dev404/bg-home-fit.png" src="/dev404/home-loop-2.mp4" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <section className="cinema-copy home-copy">
        <p className="ref-kicker">The dream is real.</p>
        <h1 className="static-title" data-text="DEV 404">DEV 404</h1>
        <div className="home-intro">
          <p>I explore the space between what’s real and what lives behind my eyes.</p>
          <p>
            DEV 404 is where my music, my dreams, and my memories collide. Every song is a signal built from the
            things I survived, the moments that shaped me, and the future I’m still trying to reach. I use sound and
            visuals to turn those pieces into something you can feel.
          </p>
          <p>
            There’s a code in everything: the past, the pain, the patterns, the dreams that keep repeating. I follow
            that logic through every verse, every image, and every broken loop until the story starts to reveal itself.
          </p>
          <p>This isn’t just music. It’s my reality translated.</p>
        </div>
        <a className="redline-button" href="/music">Enter the loop</a>
        <nav className="home-artist-links" aria-label="Featured YouTube videos">
          {featuredVideos.map((video) => (
            <a href={video.url} key={video["@id"]} target="_blank" rel="noreferrer">
              {video.name}
            </a>
          ))}
        </nav>
      </section>
      <HomeRecommendations />
      <section className="home-aurelia-card" aria-label="Featured Aurelia signal">
        <div className="home-aurelia-frame">
          <iframe
            title="AURELIA official playlist"
            src={`https://www.youtube.com/embed/${aureliaPlaylist.videos[0].id}?list=${aureliaPlaylist.id}`}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="home-aurelia-copy">
          <p>New artist signal</p>
          <h2>AURELIA</h2>
          <span>{aureliaPlaylist.videos[0].title} and the complete AURELIA playlist.</span>
          <a href={aureliaPlaylist.url} target="_blank" rel="noreferrer">Watch playlist</a>
          <a href="/aurelia">Enter Aurelia</a>
        </div>
      </section>
    </main>
  );
}
