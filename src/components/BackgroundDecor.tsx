import type { CSSProperties } from "react";

type Variant = "hero" | "ai" | "achieve";

type Glyph = { s: string; x: string; y: string; size: string; delay: string; dur: string };
type Dot = { x: string; y: string; delay: string; dur: string };

/* Deterministic positions (no Math.random) so SSR and hydration render identically. */
const HERO_SYMBOLS: Glyph[] = [
  { s: "∑", x: "64%", y: "10%", size: "2.6rem", delay: "0s", dur: "8s" },
  { s: "√", x: "80%", y: "58%", size: "2.1rem", delay: "1.2s", dur: "9s" },
  { s: "π", x: "50%", y: "70%", size: "1.9rem", delay: "2s", dur: "7.5s" },
  { s: "∞", x: "90%", y: "26%", size: "2.3rem", delay: ".6s", dur: "10s" },
  { s: "Δ", x: "38%", y: "14%", size: "1.7rem", delay: "1.6s", dur: "8.5s" },
];

const AI_SYMBOLS: Glyph[] = [
  { s: "ƒ", x: "14%", y: "20%", size: "1.8rem", delay: ".4s", dur: "8s" },
  { s: "∑", x: "88%", y: "66%", size: "2rem", delay: "1.4s", dur: "9.5s" },
];

const DOTS: Dot[] = [
  { x: "6%", y: "24%", delay: "0s", dur: "12s" },
  { x: "14%", y: "68%", delay: "1.1s", dur: "16s" },
  { x: "22%", y: "12%", delay: "2.3s", dur: "14s" },
  { x: "33%", y: "78%", delay: ".7s", dur: "15s" },
  { x: "45%", y: "34%", delay: "1.9s", dur: "13s" },
  { x: "57%", y: "62%", delay: "2.8s", dur: "17s" },
  { x: "68%", y: "18%", delay: ".3s", dur: "12.5s" },
  { x: "76%", y: "74%", delay: "1.5s", dur: "16.5s" },
  { x: "85%", y: "42%", delay: "2.1s", dur: "14.5s" },
  { x: "93%", y: "26%", delay: ".9s", dur: "13.5s" },
  { x: "90%", y: "86%", delay: "1.7s", dur: "15.5s" },
  { x: "27%", y: "48%", delay: "2.5s", dur: "18s" },
];

/**
 * Purely decorative background layer: glowing waves, a fine grid, floating
 * math symbols and drifting particles. Never intercepts input
 * (pointer-events: none) and collapses under prefers-reduced-motion.
 */
export function BackgroundDecor({ variant }: { variant: Variant }) {
  const symbols = variant === "hero" ? HERO_SYMBOLS : variant === "ai" ? AI_SYMBOLS : [];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {variant === "hero" && <div className="decor-grid" />}
      {variant === "hero" && (
        <>
          <div className="hero-wave hero-wave-a" />
          <div className="hero-wave hero-wave-b" />
        </>
      )}
      {variant === "ai" && <div className="decor-orb" />}
      {symbols.map((d) => (
        <span
          key={d.s + d.x}
          className="decor-symbol"
          style={{ left: d.x, top: d.y, fontSize: d.size, "--delay": d.delay, "--dur": d.dur } as CSSProperties}
        >
          {d.s}
        </span>
      ))}
      {DOTS.map((d, i) => (
        <span
          key={i}
          className="decor-dot"
          style={{ left: d.x, top: d.y, "--delay": d.delay, "--dur": d.dur } as CSSProperties}
        />
      ))}
    </div>
  );
}
