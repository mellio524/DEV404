"use client";

import { useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { officialPlaylists, sourceLinks, videos } from "../data";

const zones = ["All", ...Array.from(new Set(videos.map((video) => video.zone)))];

export function VideoArchive() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeZone, setActiveZone] = useState("All");
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const activeVideo = videos[activeIndex];
  const activePlaylist = officialPlaylists.find((playlist) => playlist.artist === activeZone);
  const filteredVideos = activePlaylist
    ? activePlaylist.videos.map((item) => videos.find((video) => video.id === item.id)!)
    : activeZone === "All" ? videos : videos.filter((video) => video.zone === activeZone);
  const filteredIndex = filteredVideos.findIndex((video) => video.id === activeVideo.id);
  const upcomingVideos = Array.from({ length: Math.min(4, filteredVideos.length) }, (_, index) =>
    filteredVideos[(filteredIndex + index + 1) % filteredVideos.length]);

  function selectZone(zone: string) {
    setActiveZone(zone);
    const playlist = officialPlaylists.find((item) => item.artist === zone);
    const first = playlist?.videos[0] ?? videos.find((video) => zone === "All" || video.zone === zone);
    if (first) selectVideo(first.id);
  }

  function selectVideo(videoId: string) {
    const nextIndex = videos.findIndex((video) => video.id === videoId);
    setActiveIndex(nextIndex >= 0 ? nextIndex : 0);
  }

  function step(direction: -1 | 1) {
    const next = filteredVideos[(filteredIndex + direction + filteredVideos.length) % filteredVideos.length];
    if (next) selectVideo(next.id);
  }

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    setCursor({
      x: (event.clientX - bounds.left) / bounds.width - 0.5,
      y: (event.clientY - bounds.top) / bounds.height - 0.5,
    });
  }

  const motionStyle = {
    "--vx": cursor.x.toFixed(3),
    "--vy": cursor.y.toFixed(3),
  } as CSSProperties;

  return (
    <section className="dream-theatre" onPointerMove={handlePointerMove} style={motionStyle}>
      <div className="theatre-screen-panel">
        <div className="theatre-marquee">
          <div>
            <p>Now showing</p>
            <h2>{activeVideo.title}</h2>
          </div>
          <span>{activePlaylist?.artist ?? activeVideo.zone}</span>
        </div>

        <div className="theatre-screen">
          <iframe
            key={activeVideo.id}
            title={activeVideo.title}
            src={`https://www.youtube.com/embed/${activeVideo.id}${activePlaylist?.id || activeVideo.playlistId ? `?list=${activePlaylist?.id ?? activeVideo.playlistId}` : ""}`}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="theatre-console">
          <button onClick={() => step(-1)} aria-label="Previous video">
            Prev
          </button>
          <div>
            <b>{String(filteredIndex + 1).padStart(2, "0")} / {String(filteredVideos.length).padStart(2, "0")}</b>
            <span>{activeVideo.note}</span>
          </div>
          <button onClick={() => step(1)} aria-label="Next video">
            Next
          </button>
        </div>

        <div className="theatre-reel-strip" aria-label="Up next videos">
          {upcomingVideos.map((video) => (
            <button key={video.id} onClick={() => selectVideo(video.id)}>
              <img src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`} alt="" />
              <span>{video.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="video-library-panel">
        <div className="video-library-head">
          <div>
            <p>Visual archive</p>
            <h2>Dream Library</h2>
          </div>
          <a href={activePlaylist?.url ?? sourceLinks.videos} target="_blank" rel="noreferrer">
            {activePlaylist ? "Open playlist" : "Official channel"}
          </a>
        </div>

        <div className="video-zone-tabs" aria-label="Video category filters">
          {[...new Set(["All", ...officialPlaylists.map((playlist) => playlist.artist), ...zones])].map((zone) => (
            <button
              className={activeZone === zone ? "active" : ""}
              key={zone}
              aria-pressed={activeZone === zone}
              onClick={() => selectZone(zone)}
            >
              {zone}
            </button>
          ))}
        </div>

        <div className="video-library-grid" aria-label="DEV 404 video library">
          {filteredVideos.map((video) => (
            <button
              className={activeVideo.id === video.id ? "active theatre-video-card" : "theatre-video-card"}
              key={video.id}
              onClick={() => selectVideo(video.id)}
            >
              <img src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`} alt={`${video.title} thumbnail`} />
              <span className="theatre-play-dot" />
              <span className="video-card-copy">
                <small>{video.zone}</small>
                <b>{video.title}</b>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
