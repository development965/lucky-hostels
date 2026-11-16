"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/data/hostels";

type Layout = "staggered" | "strip";

/** Photographs that open into a full-screen viewer with arrow keys, swipe-free buttons and Escape. */
export function Gallery({ photos, layout = "staggered" }: { photos: Photo[]; layout?: Layout }) {
  const [open, setOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open === null, step]); // eslint-disable-line react-hooks/exhaustive-deps

  // Uneven placement: each print has its own span, ratio and drop, all on the 12-column grid.
  const staggered = [
    "col-span-12 md:col-span-7 aspect-[4/3]",
    "col-span-9 col-start-4 md:col-span-4 md:col-start-9 md:mt-40 aspect-[4/5]",
    "col-span-10 md:col-span-5 md:col-start-2 md:-mt-10 aspect-[16/10]",
    "col-span-8 col-start-5 md:col-span-5 md:col-start-8 md:mt-24 aspect-[4/3]",
    "col-span-12 md:col-span-8 md:col-start-3 md:mt-6 aspect-[21/9]",
  ];

  return (
    <>
      <ul className={layout === "staggered" ? "grid-12 gap-y-10 md:gap-y-0" : "flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]"}>
        {photos.map((p, i) => (
          <motion.li
            key={p.src}
            data-reveal
            className={layout === "staggered" ? staggered[i % staggered.length].replace(/aspect-\S+/, "") : "w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[30vw]"}
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <button type="button" className="group block w-full text-left" onClick={() => setOpen(i)} aria-label={`Open photo: ${p.alt}`}>
              <div className={`pic relative ${layout === "staggered" ? (staggered[i % staggered.length].match(/aspect-\S+/)?.[0] ?? "") : "aspect-[4/3]"}`}>
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
              </div>
              <p className="caption">{p.caption}</p>
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="on-ink fixed inset-0 z-50 flex flex-col bg-ink text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between p-4 md:p-6">
              <p className="text-small tabular-nums" aria-live="polite">
                Photo {open + 1} of {photos.length}
              </p>
              <button ref={closeRef} type="button" onClick={() => setOpen(null)} aria-label="Close photo viewer" className="grid h-12 w-12 place-items-center rounded-full bg-white/12 hover:bg-white/20">
                <X size={22} aria-hidden="true" />
              </button>
            </div>
            <div className="relative min-h-0 flex-1 px-4 md:px-20" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={photos[open].src}
                  className="relative h-full w-full"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Image src={photos[open].src} alt={photos[open].alt} fill sizes="100vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex items-center justify-between gap-4 p-4 md:p-6">
              <p className="max-w-[60ch] text-small text-white/85">{photos[open].caption}</p>
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="grid h-12 w-12 place-items-center rounded-full bg-white/12 hover:bg-white/20">
                  <ArrowLeft size={20} aria-hidden="true" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next photo" className="grid h-12 w-12 place-items-center rounded-full bg-accent text-white">
                  <ArrowRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
