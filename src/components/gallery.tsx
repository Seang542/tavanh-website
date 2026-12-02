"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, Heart, X } from "lucide-react";

import { burstHearts } from "@/components/effects";
import { T, type Text } from "@/components/language";
import { asset, cn } from "@/lib/utils";

export type Photo = {
  src: string;
  /** size in pixels */
  w: number;
  h: number;
  caption?: Text;
  /** which part of the photo to keep in the small tile, e.g. "50% 30%" */
  focus?: string;
};

export function Gallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [liked, setLiked] = useState<Set<number>>(new Set());
  const touchX = useRef<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const go = useCallback(
    (step: number) =>
      setOpen((i) => (i === null ? i : (i + step + photos.length) % photos.length)),
    [photos.length]
  );

  // Keyboard + stop the page scrolling behind the viewer
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close, go]);

  const like = (i: number, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    burstHearts(r.left + r.width / 2, r.top + r.height / 2, 16, 110);
    setLiked((s) => new Set(s).add(i));
  };

  const current = open === null ? null : photos[open];

  return (
    <>
      {/* ---------- Grid ---------- */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setOpen(i)}
            className="group relative aspect-[3/4] cursor-zoom-in overflow-hidden rounded-2xl bg-rose-50 shadow-md ring-1 ring-rose-100 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-rose-200/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
          >
            <Image
              src={asset(p.src)}
              alt={p.caption?.en ?? `Photo ${i + 1}`}
              fill
              sizes="(max-width: 640px) 50vw, 220px"
              style={{ objectPosition: p.focus ?? "center" }}
              className="object-cover transition duration-700 group-hover:scale-110"
            />
            {/* soft dark fade so the caption is readable */}
            <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
            {p.caption && (
              <span className="absolute inset-x-0 bottom-0 p-3 text-left text-sm font-medium text-white drop-shadow">
                <T text={p.caption} />
              </span>
            )}
            <span className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full bg-white/85 opacity-0 shadow backdrop-blur transition duration-300 group-hover:opacity-100">
              <Expand className="size-4 text-rose-500" />
            </span>
            {liked.has(i) && (
              <span className="absolute top-2 left-2 flex size-7 items-center justify-center rounded-full bg-white/90 shadow">
                <Heart className="size-4 fill-rose-500 text-rose-500" />
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ---------- Full-size viewer ---------- */}
      {current && open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="animate-in fade-in fixed inset-0 z-[55] flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-sm duration-200"
          onClick={close}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30"
          >
            <X className="size-5" />
          </button>

          <div
            key={open}
            className="animate-in zoom-in-95 fade-in relative flex max-h-full flex-col items-center duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={asset(current.src)}
              alt={current.caption?.en ?? `Photo ${open + 1}`}
              width={current.w}
              height={current.h}
              sizes="(max-width: 768px) 100vw, 768px"
              priority
              className="max-h-[75dvh] w-auto rounded-2xl object-contain shadow-2xl"
            />
            <div className="mt-4 flex items-center gap-4 text-white">
              <span className="text-sm opacity-70">
                {open + 1} / {photos.length}
              </span>
              {current.caption && (
                <span className="font-heading text-lg">
                  <T text={current.caption} />
                </span>
              )}
              <button
                type="button"
                aria-label="Like"
                onClick={(e) => like(open, e.currentTarget)}
                className="flex size-10 items-center justify-center rounded-full bg-white/15 transition hover:scale-110 hover:bg-white/30 active:scale-95"
              >
                <Heart
                  className={cn(
                    "size-5 transition",
                    liked.has(open) ? "fill-rose-500 text-rose-500" : "text-white"
                  )}
                />
              </button>
            </div>
          </div>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                className="absolute top-1/2 left-3 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:left-6"
              >
                <ChevronLeft className="size-6" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                className="absolute top-1/2 right-3 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:right-6"
              >
                <ChevronRight className="size-6" />
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
