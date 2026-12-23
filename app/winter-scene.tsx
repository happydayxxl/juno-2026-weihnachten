"use client";

import { useEffect, useRef } from "react";
import { RabbitEars } from "./rabbit-ears";

const duration = "290ms";

function LidMotion({ open, closed }: { open: string; closed: string }) {
  return (
    <animate attributeName="d" begin="indefinite" dur={duration}
      keyTimes="0;.31;.5;1" values={[open, closed, closed, open].join(";")} />
  );
}

export function WinterScene() {
  const eye = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lids = eye.current?.querySelectorAll("animate");
    let timer: number;

    function schedule(delay: number, second = false) {
      timer = window.setTimeout(() => {
        lids?.forEach(lid => lid.beginElement());
        if (!second && Math.random() < 0.22) schedule(450, true);
        else schedule(18000 + Math.random() * 14000);
      }, delay);
    }

    function reset() {
      window.clearTimeout(timer);
      if (!motion.matches && !document.hidden) schedule(5000 + Math.random() * 4000);
    }

    reset();
    motion.addEventListener("change", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);

  return (
    <div className="winter-scene" aria-hidden="true">
      <RabbitEars />
      <svg className="rabbit-eye" ref={eye} viewBox="0 0 34 24" preserveAspectRatio="none">
        <defs>
          <linearGradient id="fur" x1="0" y1="0" x2=".8" y2="1">
            <stop stopColor="#f4e3d3" />
            <stop offset=".48" stopColor="#c8bcbc" />
            <stop offset="1" stopColor="#96909f" />
          </linearGradient>
        </defs>
        <g opacity="0">
          <animate attributeName="opacity" begin="indefinite" dur={duration}
            values="0;1;1;0" keyTimes="0;.14;.78;1" />
          {/* Die Lider treffen sich knapp unterhalb der Pupille. */}
          <path fill="#c6bdbe">
            <LidMotion open="M2 15 Q18 28 31 14 Q18 28 2 15Z"
              closed="M2 15 Q18 28 31 14 Q18 20 2 15Z" />
          </path>
          <path fill="url(#fur)">
            <LidMotion open="M2 15 C12 -3 24 -5 31 14 Q18 -9 2 15Z"
              closed="M2 15 C12 -3 24 -5 31 14 Q18 20 2 15Z" />
          </path>
          <path fill="none" stroke="#48302d" strokeWidth="2.1" strokeLinecap="round">
            <LidMotion open="M2 15 Q18 -9 31 14" closed="M2 15 Q18 20 31 14" />
          </path>
        </g>
      </svg>
    </div>
  );
}
