"use client";

import { useState } from "react";

type Playlist = {
  artist: string;
  id: string;
  url: string;
  videos: { id: string; title: string }[];
};

export function ArtistPlaylist({ playlist }: { playlist: Playlist }) {
  const [selected, setSelected] = useState(playlist.videos[0]);
  return (
    <div className="artist-playlist">
      <div className="aurelia-video-shell">
        <iframe
          key={selected.id}
          title={`${playlist.artist} - ${selected.title}`}
          src={`https://www.youtube.com/embed/${selected.id}?list=${playlist.id}`}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className="artist-playlist-tracks" aria-label={`${playlist.artist} videos`}>
        {playlist.videos.map((video) => (
          <button key={video.id} aria-pressed={video.id === selected.id} onClick={() => setSelected(video)}>
            <img src={`https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`} alt="" loading="lazy" />
            <span>{video.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
