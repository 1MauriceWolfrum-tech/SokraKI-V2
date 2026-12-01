"use client";

import { useEffect, useRef, useState } from "react";
import { IconPause, IconPlay } from "@/components/Icons";

// Ruhiges Hintergrundvideo im Kopfbereich der Kursseite. Rein dekorativ: ohne Ton und für Screenreader
// ausgeblendet. Ein Knopf hält es an (WCAG 2.2.2). Bei „Bewegung reduzieren“ und auf kleinen Bildschirmen
// startet es nicht von selbst – dann ist nur das Standbild zu sehen.
// Video: leeres Klassenzimmer, Pexels-Video 5734765 (Pexels-Lizenz).

export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [laeuft, setLaeuft] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const ruhig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const klein = window.matchMedia("(max-width: 700px)").matches;
    if (ruhig || klein) return;
    v.play().catch(() => setLaeuft(false));
  }, []);

  function umschalten() {
    const v = video.current;
    if (!v) return;
    if (v.paused) void v.play().catch(() => setLaeuft(false));
    else v.pause();
  }

  return (
    <div className="held-medien">
      <video
        ref={video}
        className="held-video"
        src="/videos/hero-klassenzimmer.mp4"
        poster="/videos/hero-klassenzimmer.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setLaeuft(true)}
        onPause={() => setLaeuft(false)}
      />
      <div className="held-schleier" />
      <button
        type="button"
        className="held-video-knopf"
        onClick={umschalten}
        aria-label={laeuft ? "Hintergrundvideo anhalten" : "Hintergrundvideo abspielen"}
        title={laeuft ? "Video anhalten" : "Video abspielen"}
      >
        {laeuft ? <IconPause groesse={18} /> : <IconPlay groesse={18} />}
      </button>
    </div>
  );
}
