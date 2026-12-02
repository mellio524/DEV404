"use client";

import { useEffect, useState } from "react";

type PageLoopVideoProps = {
  poster: string;
  src: string;
};

export function PageLoopVideo({ poster, src }: PageLoopVideoProps) {
  const [motion, setMotion] = useState(false);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 861px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotion(desktop.matches && !reduced.matches);
    update();
    desktop.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => { desktop.removeEventListener("change", update); reduced.removeEventListener("change", update); };
  }, []);
  if (!motion) return <img aria-hidden="true" alt="" className="page-loop-video" src={poster} />;
  return (
    <video
      aria-hidden="true"
      autoPlay
      className="page-loop-video"
      key={src}
      loop
      muted
      playsInline
      poster={poster}
      preload="auto"
      src={src}
    />
  );
}
