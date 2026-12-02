"use client";

import { useEffect } from "react";
import { Heart } from "lucide-react";

import { T, type Text } from "@/components/language";
import { cn } from "@/lib/utils";

const HEART_SVG =
  '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor"><path d="M12 21s-7.5-4.6-10-9.2C.3 8.4 2.2 4 6.3 4c2.3 0 3.9 1.3 5.7 3.4C13.8 5.3 15.4 4 17.7 4 21.8 4 23.7 8.4 22 11.8 19.5 16.4 12 21 12 21z"/></svg>';

const COLORS = ["#f43f5e", "#fb7185", "#ec4899", "#f472b6", "#fda4af", "#fb923c"];

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Pops a little cloud of hearts at (x, y) on the screen. */
export function burstHearts(x: number, y: number, count = 8, spread = 70) {
  if (typeof window === "undefined" || reducedMotion()) return;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.6;
    const dist = spread * (0.6 + Math.random() * 0.7);
    const size = 10 + Math.random() * 14;
    el.className = "heart-burst";
    el.innerHTML = HEART_SVG;
    el.style.left = `${x - size / 2}px`;
    el.style.top = `${y - size / 2}px`;
    el.style.width = el.style.height = `${size}px`;
    el.style.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    el.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    el.style.setProperty("--dy", `${Math.sin(angle) * dist - 30}px`);
    el.style.setProperty("--rot", `${Math.random() * 60 - 30}deg`);
    el.addEventListener("animationend", () => el.remove());
    document.body.appendChild(el);
  }
}

/** Every click or tap on the page makes a small heart burst. */
export function ClickHearts() {
  useEffect(() => {
    const onDown = (e: PointerEvent) => burstHearts(e.clientX, e.clientY);
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);
  return null;
}

// Fixed values so server and browser render the same hearts.
const FLOATING = [
  { left: 4, size: 14, dur: 16, delay: 0 },
  { left: 12, size: 22, dur: 21, delay: 6 },
  { left: 21, size: 12, dur: 14, delay: 11 },
  { left: 30, size: 18, dur: 19, delay: 3 },
  { left: 39, size: 10, dur: 13, delay: 8 },
  { left: 48, size: 24, dur: 23, delay: 14 },
  { left: 57, size: 13, dur: 15, delay: 1 },
  { left: 66, size: 19, dur: 20, delay: 9 },
  { left: 74, size: 11, dur: 14, delay: 4 },
  { left: 82, size: 21, dur: 22, delay: 12 },
  { left: 90, size: 15, dur: 17, delay: 7 },
  { left: 96, size: 12, dur: 15, delay: 2 },
];

/** Soft hearts drifting up behind the whole page. */
export function FloatingHearts() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* soft pink glow blobs */}
      <div className="blob absolute -top-24 -left-24 size-96 rounded-full bg-rose-200/50 blur-3xl" />
      <div className="blob absolute top-1/3 -right-32 size-[28rem] rounded-full bg-pink-200/40 blur-3xl [animation-delay:-6s]" />
      <div className="blob absolute -bottom-32 left-1/4 size-96 rounded-full bg-orange-100/60 blur-3xl [animation-delay:-12s]" />
      {FLOATING.map((h, i) => (
        <Heart
          key={i}
          className="float-heart absolute -bottom-10 fill-current text-rose-300/60"
          style={{
            left: `${h.left}%`,
            width: h.size,
            height: h.size,
            animationDuration: `${h.dur}s`,
            animationDelay: `-${h.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/** Little sparkles twinkling around the profile photo. */
export function Sparkles() {
  const spots = [
    { top: "2%", left: "8%", size: 16, delay: 0 },
    { top: "12%", left: "92%", size: 12, delay: 0.7 },
    { top: "78%", left: "-4%", size: 12, delay: 1.3 },
    { top: "88%", left: "88%", size: 18, delay: 0.4 },
    { top: "-8%", left: "60%", size: 10, delay: 1.8 },
  ];
  return (
    <>
      {spots.map((s, i) => (
        <svg
          key={i}
          aria-hidden
          viewBox="0 0 24 24"
          className="twinkle pointer-events-none absolute text-amber-300"
          style={{ top: s.top, left: s.left, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
        >
          <path
            fill="currentColor"
            d="M12 0c.6 5.6 2.4 9.4 12 12-9.6 2.6-11.4 6.4-12 12-.6-5.6-2.4-9.4-12-12C9.6 9.4 11.4 5.6 12 0z"
          />
        </svg>
      ))}
    </>
  );
}

/** A button that showers hearts when pressed. */
export function LoveButton({ label, className }: { label: Text; className?: string }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const x = r.left + r.width / 2;
        const y = r.top + r.height / 2;
        burstHearts(x, y, 18, 140);
        setTimeout(() => burstHearts(x, y - 20, 12, 100), 180);
      }}
      className={cn(
        "group inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-orange-400 px-6 text-sm font-medium text-white shadow-lg shadow-rose-300/50 transition hover:scale-105 hover:shadow-rose-400/60 active:scale-95",
        className
      )}
    >
      <Heart className="heartbeat size-5 fill-white" />
      <T text={label} />
    </button>
  );
}
