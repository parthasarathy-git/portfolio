import { useEffect, useRef, useState } from "react";
import { hero } from "./game/art.js";

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The wallpaper: a field of dots with a slow swell, which parts around the pointer */
export function DotField({ dark }: { dark: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, g = canvas.getContext("2d")!;
    const gap = 26;
    const at = { x: -999, y: -999, tx: -999, ty: -999 };
    let raf = 0, last = 0;
    const paint = (now: number) => {
      if (!still()) raf = requestAnimationFrame(paint);
      if (now - last < 30) return;
      last = now;
      at.x += (at.tx - at.x) * 0.14;
      at.y += (at.ty - at.y) * 0.14;
      const t = now / 1000;
      g.clearRect(0, 0, innerWidth, innerHeight);
      g.fillStyle = dark ? "#fff" : "#000";
      for (let y = gap / 2; y < innerHeight; y += gap)
        for (let x = gap / 2; x < innerWidth; x += gap) {
          const swell = Math.sin(x * 0.006 + t * 0.5) + Math.sin(y * 0.008 - t * 0.35 + x * 0.003);
          const dx = x - at.x, dy = y - at.y, d = Math.hypot(dx, dy) || 1, push = Math.max(0, 1 - d / 150);
          g.globalAlpha = 0.1 + 0.05 * swell + push * 0.35;
          g.beginPath();
          g.arc(x + (dx / d) * push * 12, y + (dy / d) * push * 12, 1.3 + push, 0, 7);
          g.fill();
        }
    };
    const size = () => {
      const d = Math.min(2, devicePixelRatio || 1);
      canvas.width = innerWidth * d;
      canvas.height = innerHeight * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      last = 0;
      if (still()) paint(1000);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (at.x < -900) { at.x = e.clientX; at.y = e.clientY; }
      at.tx = e.clientX;
      at.ty = e.clientY;
    };
    size();
    if (!still()) raf = requestAnimationFrame(paint);
    addEventListener("resize", size);
    addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", size);
      removeEventListener("pointermove", move);
    };
  }, [dark]);
  return <canvas ref={ref} className="field" aria-hidden="true" />;
}

/** The time in Chennai. CSS turns the hands; each starts part-way through its turn. */
export function Clock() {
  const [now] = useState(() => {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23" }).formatToParts(new Date());
    const [h, m, s] = ["hour", "minute", "second"].map((k) => Number(parts.find((p) => p.type === k)!.value));
    return { h, m, s };
  });
  const secs = now.h * 3600 + now.m * 60 + now.s;
  return (
    <svg viewBox="-50 -50 100 100" className="clock" role="img" aria-label={`Clock. It was ${now.h}:${String(now.m).padStart(2, "0")} in Chennai when you opened this page`}>
      {Array.from({ length: 60 }, (_, i) => (
        <circle key={i} cx={0} cy={-43} r={i % 5 ? 0.55 : 1.3} transform={`rotate(${i * 6})`} className={i % 5 ? "tick" : undefined} />
      ))}
      <text y="22" textAnchor="middle">Chennai</text>
      <line y2="-20" className="hand hour" style={{ animationDelay: `-${secs % 43200}s` }} />
      <line y2="-32" className="hand minute" style={{ animationDelay: `-${secs % 3600}s` }} />
      <g className="hand second" style={{ animationDelay: `-${secs % 60}s` }}>
        <circle cy="-36" r="2.4" />
      </g>
      <circle r="2.2" />
    </svg>
  );
}

/** The runner is white in the game; on this white card he has to be black */
function invert(sprite: HTMLCanvasElement) {
  const c = document.createElement("canvas"), g = c.getContext("2d")!;
  c.width = sprite.width;
  c.height = sprite.height;
  g.fillStyle = "#fff";
  g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = "difference";
  g.drawImage(sprite, 0, 0);
  g.globalCompositeOperation = "destination-in";
  g.drawImage(sprite, 0, 0);
  return c;
}

/** The game's runner, jumping bugs on a small dot screen */
export function Runner() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, g = canvas.getContext("2d")!;
    const W = canvas.width, H = canvas.height;
    const jump = invert(hero.jump), run = hero.run.map(invert);
    let raf = 0;
    const paint = (now: number) => {
      const x = still() ? 66 : (now / 1000) * 46;
      g.clearRect(0, 0, W, H);
      g.fillStyle = "#000";
      for (let i = 0; i < W; i += 2) g.fillRect(i, H - 6, 1, 1);
      for (let i = 0; i < 14; i++) g.fillRect(Math.floor((((i * 23 - x) % 140) + 140) % 140), H - 4 + ((i * 7) % 3), 2, 1);
      const bug = Math.floor((((150 - x) % 150) + 150) % 150) - 10;
      g.fillStyle = "#d71921";
      g.fillRect(bug, H - 11, 7, 4);
      g.fillRect(bug + 1, H - 12, 5, 1);
      for (const k of [0, 3, 6]) g.fillRect(bug + k, H - 7, 1, 1);
      const near = (bug - 56) / 26, up = Math.abs(near) < 1 ? Math.round((1 - near * near) * 15) : 0;
      g.drawImage(up ? jump : run[Math.floor(x / 7) % 4], 54, H - 26 - up);
      if (!still()) raf = requestAnimationFrame(paint);
    };
    raf = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} width={96} height={44} className="runner" aria-hidden="true" />;
}
