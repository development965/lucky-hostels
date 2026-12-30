import { ArrowRight, CalendarDays, MapPin, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { freeBeds, lowestRent, roomsOf, sharingRange, type Inventory } from "@/lib/availability";
import { amenityLabels, fullAddress, genderLabel, type Hostel } from "@/lib/data/hostels";
import { inr, waLink, waMessages } from "@/lib/site";
import { Reveal, Unmask } from "./Reveal";
import { StatusBadge } from "./StatusBadge";

/** Server-rendered property list: every fact is in the HTML for crawlers and for visitors without JavaScript. */
export function PropertyRows({ items, inventory }: { items: Hostel[]; inventory: Inventory }) {
  return (
    <ul className="flex flex-col gap-20 md:gap-32">
      {items.map((h, i) => {
        const rooms = roomsOf(inventory, h.slug);
        const from = lowestRent(rooms);
        const range = sharingRange(rooms);
        return (
        <li key={h.slug}>
          <article className="grid-12 items-center gap-y-7">
            <Unmask className={`col-span-12 md:col-span-6 ${i % 2 ? "md:order-2 md:col-start-7" : ""}`}>
              <Link href={`/hostels/${h.slug}`} className="group block" aria-label={`${h.name}: view details`}>
                <div className={`pic relative ${i % 2 ? "aspect-[4/3] md:aspect-[5/4]" : "aspect-[4/3] md:aspect-[16/11]"}`}>
                  <Image src={h.cover.src} alt={h.cover.alt} fill sizes="(min-width: 768px) 46vw, 100vw" className="object-cover" />
                </div>
              </Link>
              <p className="caption">{h.cover.caption}</p>
            </Unmask>
            <Reveal className={`col-span-12 md:col-span-5 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-8"}`} delay={0.1}>
              <h2 className="text-head md:text-[clamp(2rem,3.4vw,3.25rem)]">
                <Link href={`/hostels/${h.slug}`}>{h.area}</Link>
              </h2>
              <p className="mt-3 font-semibold text-ink-soft">
                {h.category}, for {genderLabel(h.gender).toLowerCase()} only
              </p>
              <p className="mt-4 flex gap-2">
                <MapPin size={19} className="mt-1 shrink-0" aria-hidden="true" />
                {fullAddress(h)}
              </p>
              <p className="mt-4 max-w-[44ch] text-ink-soft">{h.intro}</p>
              <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-small">
                {from !== null && <strong>From {inr(from)} a month</strong>}
                {range && <span>· {range}</span>}
                <StatusBadge beds={freeBeds(rooms)} />
              </p>
              <p className="mt-2 text-small text-ink-soft">{h.amenities.map((a) => amenityLabels[a]).join(" · ")}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href={`/hostels/${h.slug}`} className="btn btn-ink btn-sm">
                  View details
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href={`/visit?hostel=${h.slug}`} className="btn btn-quiet btn-sm">
                  <CalendarDays size={16} aria-hidden="true" />
                  Book a visit
                </Link>
                <a href={waLink(waMessages.property(h.area))} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-sm">
                  <MessageCircle size={16} aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </Reveal>
          </article>
        </li>
        );
      })}
    </ul>
  );
}
