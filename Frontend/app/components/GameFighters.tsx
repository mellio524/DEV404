"use client";

import { useEffect, useRef, useState } from "react";

const fighters = [
  { id: "devpool", name: "DEVPOOL", role: "Into the dream", description: "Follow DEVPOOL through the Sandman's world in a fight for his friends." },
  { id: "nightmare", name: "Nightmare", role: "Sandman's miniboss", description: "Nightmare stands among the foes waiting inside the Sandman's dream world." },
  { id: "josh", name: "J.O.S.H", role: "Dream-world foe", description: "One of the opponents DEVPOOL must face on his journey through the dream." },
  { id: "null-director", name: "The Null Director", role: "Dream-world foe", description: "Meet the Null Director in the prerelease cinematic, then face the fight ahead." },
];

export function GameFighters() {
  const [selected, setSelected] = useState(fighters[0]);
  const [motion, setMotion] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 861px)");
    const update = () => setMotion(desktop.matches && !preference.matches);
    update(); preference.addEventListener("change", update); desktop.addEventListener("change", update);
    return () => { preference.removeEventListener("change", update); desktop.removeEventListener("change", update); };
  }, []);
  useEffect(() => {
    const videos = root.current?.querySelectorAll("video");
    if (!videos) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting && motion) void video.play().catch(() => {});
        else video.pause();
      }
    }, { threshold: 0.15 });
    videos.forEach((video) => { if (!motion) video.pause(); observer.observe(video); });
    return () => observer.disconnect();
  }, [motion]);
  return (
    <div ref={root}>
      <div className="fighter-tools"><button onClick={() => setMotion(!motion)} aria-pressed={!motion}>{motion ? "Pause motion" : "Play motion"}</button></div>
      <div className="fighter-grid">
        {fighters.map((fighter) => (
          <button className="fighter-card" key={fighter.id} onClick={() => setSelected(fighter)} aria-pressed={selected.id === fighter.id}>
            <video src={`/dev404/fighters/${fighter.id}.mp4`} poster={`/dev404/fighters/${fighter.id}.jpg`} muted loop playsInline preload="none" aria-hidden="true" />
            <span><b>{fighter.name}</b></span>
          </button>
        ))}
      </div>
      <div className="fighter-description" aria-live="polite"><b>{selected.name}</b><span>{selected.role}</span><p>{selected.description}</p></div>
    </div>
  );
}
