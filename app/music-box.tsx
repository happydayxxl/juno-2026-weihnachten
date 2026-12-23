"use client";

import { Music2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function MusicBox() {
  const track = useRef<HTMLAudioElement>(null);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const player = track.current;
    if (!player || !enabled) return;

    // Falls der Browser Autoplay blockiert, beim ersten Tippen starten.
    function resume(event?: Event) {
      if (event?.target instanceof Element && event.target.closest(".music")) return;
      if (player?.paused) void player.play().catch(() => {});
    }

    resume();
    const events = ["pointerdown", "touchend", "keydown", "click"];
    events.forEach(event => document.addEventListener(event, resume, true));
    return () => {
      events.forEach(event => document.removeEventListener(event, resume, true));
      player.pause();
    };
  }, [enabled]);

  function toggle() {
    if (!enabled) void track.current?.play().catch(() => setEnabled(false));
    setEnabled(!enabled);
  }

  return (
    <>
      <audio ref={track} src="/winterfunkeln.mp3" loop preload="auto"
        onError={() => setEnabled(false)} />
      <button className="music" aria-label="Musik" aria-pressed={enabled} onClick={toggle}>
        <Music2 size={17} strokeWidth={1.7} /> Musik {enabled ? "an" : "aus"}
      </button>
    </>
  );
}
