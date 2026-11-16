"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { testimonials } from "@/lib/data/hostels";

/** Three genuine resident quotes. The visitor chooses whose words to read; nothing rotates on its own. */
export function Testimonials() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const t = testimonials[i];
  return (
    <div className="grid gap-10 md:grid-cols-12 md:items-end">
      <div className="min-h-[13rem] md:col-span-8 md:min-h-[15rem]" id="testimonial-panel" role="tabpanel" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.blockquote
            key={t.name}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-display text-[clamp(1.3125rem,0.9rem+1.7vw,2.25rem)] leading-[1.2]">“{t.quote}”</p>
            <footer className="mt-5 text-white/80">{t.name}, Lucky Hostels resident</footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>
      <div role="tablist" aria-label="Choose a resident" className="flex flex-wrap gap-2 md:col-span-4 md:justify-end">
        {testimonials.map((x, n) => (
          <button
            key={x.name}
            role="tab"
            type="button"
            aria-selected={n === i}
            aria-controls="testimonial-panel"
            onClick={() => setI(n)}
            className={`min-h-11 rounded-full px-5 font-semibold transition-colors duration-300 ${n === i ? "bg-accent text-white" : "bg-white/12 text-white hover:bg-white/20"}`}
          >
            {x.name}
          </button>
        ))}
      </div>
    </div>
  );
}
