"use client";

import { useEffect, useRef } from "react";
import landscapeArt from "../public/wunderland-breit.webp";
import portraitArt from "../public/wunderland-hoch.webp";

// Konturen im 240 × 200 Pixel großen Ausschnitt rund um den Kopf.
const landscape = {
  x: 1500, y: 270,
  back: "M85 130 C94 102 106 64 140 51 Q162 42 156 69 Q121 94 105 134 Q96 135 85 130Z",
  front: "M102 143 C115 102 140 66 184 56 Q207 52 200 76 C193 101 182 128 149 143 Q138 148 133 155 Q116 160 102 143Z",
  behind: "M85 129 C103 71 124 54 145 46 Q162 41 160 64 C191 46 211 48 203 78 Q185 132 151 147 L140 153 Q116 144 105 133Z",
};

const portrait = {
  x: 640, y: 1120,
  back: "M89 123 C105 84 114 60 146 47 Q163 40 158 63 Q126 83 107 126 Q98 128 89 123Z",
  front: "M105 134 C122 94 141 66 180 53 Q205 47 197 72 C186 105 175 121 148 134 Q139 139 133 146 Q117 151 105 134Z",
  behind: "M89 122 C106 74 125 52 148 43 Q163 39 162 58 C197 37 210 49 199 79 Q179 128 152 137 L137 146 Q120 136 108 126Z",
};

function twitch(canvas: HTMLCanvasElement, image: HTMLImageElement, mobile: boolean) {
  const context = canvas.getContext("2d");
  if (!context || !image.naturalWidth) return () => {};
  const ctx = context;
  const { x, y, back, front, behind } = mobile ? portrait : landscape;
  const farEar = new Path2D(back);
  const nearEar = new Path2D(front);
  const forest = new Path2D(behind);
  const start = performance.now();
  const strength = 0.8 + Math.random() * 0.2;
  let frame: number;
  const base = mobile ? 124 : 132;
  const shadow = ctx.createLinearGradient(118, base - 42, 136, base - 22);
  shadow.addColorStop(0, "#857576");
  shadow.addColorStop(1, "#e1cfc3");

  function ear(path: Path2D, px: number, py: number, angle: number, turn: number) {
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(angle);
    ctx.scale(Math.cos(turn), 1);
    ctx.translate(-px, -py);
    // Beim Aufstellen wird ein Stück des hinteren Ohrs sichtbar.
    if (path === farEar) {
      ctx.fillStyle = shadow;
      ctx.beginPath();
      ctx.moveTo(98, base);
      ctx.quadraticCurveTo(121, base - 53, 156, base - 64);
      ctx.quadraticCurveTo(149, base - 26, 114, base + 3);
      ctx.fill();
    }
    ctx.clip(path);
    ctx.drawImage(image, x, y, 240, 200, 0, 0, 240, 200);
    ctx.restore();
  }

  // Kurzes Aufrichten, dann etwas langsamer mit leichtem Nachfedern zurück.
  function lift(t: number) {
    if (t <= 0 || t >= 1) return 0;
    if (t < 0.26) return Math.sin(t / 0.26 * Math.PI / 2) ** 2;
    if (t < 0.75) return Math.cos((t - 0.26) / 0.49 * Math.PI / 2) ** 2;
    return 0.14 * Math.sin((t - 0.75) * 4 * Math.PI) ** 2;
  }

  function draw(now: number) {
    const elapsed = Math.max(0, now - start);
    ctx.clearRect(0, 0, 240, 200);
    if (elapsed >= 920) {
      canvas.style.opacity = "0";
      return;
    }
    const far = lift(elapsed / 760) * strength;
    const near = lift((elapsed - 130) / 790) * strength;

    ctx.save();
    ctx.clip(forest);
    ctx.drawImage(image, x, y - 130, 240, 200, 0, 0, 240, 200);
    ctx.restore();
    canvas.style.opacity = String(Math.min(1, elapsed / 60, (920 - elapsed) / 95));
    ear(farEar, 98, base, -0.17 * far, 0.23 * far);
    ear(nearEar, 118, base + 12, -0.095 * near, 0.19 * near);
    frame = requestAnimationFrame(draw);
  }

  ctx.setTransform(2, 0, 0, 2, 0, 0);
  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    ctx.clearRect(0, 0, 240, 200);
    canvas.style.opacity = "0";
  };
}

export function RabbitEars() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = matchMedia("(max-aspect-ratio: 1/1)");
    const image = new Image();
    let timer: number;
    let stop: (() => void) | undefined;

    function move() {
      if (canvas.current) stop = twitch(canvas.current, image, mobile.matches);
      timer = window.setTimeout(move, 22000 + Math.random() * 16000);
    }

    function clear() {
      window.clearTimeout(timer);
      stop?.();
    }

    function reset() {
      clear();
      if (motion.matches || document.hidden) return;
      image.src = mobile.matches ? portraitArt.src : landscapeArt.src;
      timer = window.setTimeout(move, 3200 + Math.random() * 900);
    }

    reset();
    mobile.addEventListener("change", reset);
    motion.addEventListener("change", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      clear();
      mobile.removeEventListener("change", reset);
      motion.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);

  return <canvas className="rabbit-ears" width={480} height={400} ref={canvas} />;
}
