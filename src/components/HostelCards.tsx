"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Cctv, MapPin, UtensilsCrossed, WashingMachine, Wifi } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { freeBeds, lowestRent, roomsOf, sharingRange, type Inventory } from "@/lib/availability";
import { genderShort, hostels, type Gender } from "@/lib/data/hostels";
import { inr } from "@/lib/site";
import { StatusBadge } from "./StatusBadge";

const tabs: { value: Gender | ""; label: string }[] = [
  { value: "", label: "All hostels" },
  { value: "men", label: "Boys" },
  { value: "women", label: "Girls" },
];

/** Hostel cards with a boys / girls switch. Every card is in the server-rendered HTML; the switch only hides some. */
export function HostelCards({ inventory }: { inventory: Inventory }) {
  const [gender, setGender] = useState<Gender | "">("");
  const reduce = useReducedMotion();
  const shown = hostels.filter((h) => !gender || h.gender === gender);

  return (
    <div>
      <div role="group" aria-label="Show hostels for" className="mx-auto mb-10 flex w-fit gap-1 rounded-full bg-paper-2 p-1.5">
        {tabs.map((t) => (
          <button
            key={t.label}
            type="button"
            aria-pressed={gender === t.value}
            data-cta={`filter_${t.value === "men" ? "boys" : t.value === "women" ? "girls" : "all"}`}
            onClick={() => setGender(t.value)}
            className={`relative min-h-11 rounded-full px-5 text-small font-semibold transition-colors duration-300 ${gender === t.value ? "text-white" : "text-ink hover:text-accent"}`}
          >
            {gender === t.value && (
              <motion.span layoutId="hostel-tab" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
            )}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>

      <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-5 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((h) => {
            const rooms = roomsOf(inventory, h.slug);
            const from = lowestRent(rooms);
            const range = sharingRange(rooms);
            return (
            <motion.li
              className="w-[78vw] shrink-0 snap-start sm:w-auto"
              key={h.slug}
              layout={reduce ? false : "position"}
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link href={`/hostels/${h.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={h.cover.src}
                    alt={h.cover.alt}
                    fill
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out-strong group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 flex gap-1.5">
                    <span className={`rounded-full px-2.5 py-1 text-[0.8125rem] font-semibold text-white ${h.gender === "men" ? "bg-accent" : "bg-[#b8336a]"}`}>{genderShort(h.gender)}</span>
                    {range && <span className="rounded-full bg-white/95 px-2.5 py-1 text-[0.8125rem] font-semibold text-ink">{range}</span>}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-[1.125rem] font-semibold leading-snug">{h.name.replace("Lucky ", "")}</h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-small text-ink-soft">
                    <MapPin size={15} aria-hidden="true" />
                    {h.addressLines.length > 2 ? h.addressLines.at(-2) : h.addressLines[0]}
                  </p>
                  <div className="mt-3 flex items-center gap-3 text-ink-soft" aria-label="Wi-Fi, food, CCTV and laundry">
                    <Wifi size={17} aria-hidden="true" />
                    <UtensilsCrossed size={17} aria-hidden="true" />
                    <Cctv size={17} aria-hidden="true" />
                    <WashingMachine size={17} aria-hidden="true" />
                  </div>
                  <div className="mt-4">
                    <StatusBadge beds={freeBeds(rooms)} />
                  </div>
                  <div className="mt-auto flex items-end justify-between pt-5">
                    {from === null ? (
                      <p className="text-small text-ink-soft">Rent on request</p>
                    ) : (
                      <p>
                        <span className="block text-[0.8125rem] text-ink-soft">Starting from</span>
                        <span className="font-display text-[1.375rem] font-semibold tabular-nums">{inr(from)}</span>
                        <span className="text-small text-ink-soft"> /month</span>
                      </p>
                    )}
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-white transition-transform duration-500 ease-out-strong group-hover:translate-x-1">
                      <ArrowRight size={18} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </div>
  );
}
