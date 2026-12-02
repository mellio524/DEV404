"use client";

import { useState } from "react";

const scenes = [
  { id: "jphoDSUouZo", title: "The Null Director" },
  { id: "BrD7vTBC25Q", title: "DEVPOOL - Night Fall" },
];

export function GameCutscenes() {
  const [selected, setSelected] = useState(scenes[0]);
  const [playing, setPlaying] = useState(false);
  return (
    <div className="combat-cinema">
      <div className="combat-screen">
        {playing ? <iframe
          key={selected.id}
          title={`${selected.title} - prerelease game cutscene`}
          src={`https://www.youtube.com/embed/${selected.id}?autoplay=1`}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        /> : <button className="combat-play" onClick={() => setPlaying(true)} aria-label={`Play ${selected.title}`}>
          <img src={`https://i.ytimg.com/vi/${selected.id}/maxresdefault.jpg`} alt="" />
          <span aria-hidden="true">&#9654;</span>
        </button>}
      </div>
      <div className="combat-scene-list" aria-label="Prerelease cutscenes">
        {scenes.map((scene) => (
          <button key={scene.id} aria-pressed={scene.id === selected.id} onClick={() => { setSelected(scene); setPlaying(false); }}>
            <img src={`https://i.ytimg.com/vi/${scene.id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span><small>Prerelease cutscene</small><b>{scene.title}</b></span>
          </button>
        ))}
        <a href={`https://www.youtube.com/watch?v=${selected.id}`} target="_blank" rel="noreferrer">
          Watch {selected.title} on YouTube
        </a>
      </div>
    </div>
  );
}
