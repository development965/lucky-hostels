import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { formatUpdated, freeBeds, lowestRent, roomsOf, sharingLabel, statusOf, type Inventory, type RoomType } from "@/lib/availability";
import { genderShort, hostels } from "@/lib/data/hostels";
import { inr, waLink, waMessages } from "@/lib/site";
import { StatusBadge } from "./StatusBadge";

const chip = {
  available: "bg-ok-soft text-ok",
  few: "bg-warn-soft text-warn",
  full: "bg-full-soft text-full",
  unknown: "bg-paper-2 text-ink-soft",
} as const;

function RoomChips({ rooms }: { rooms: RoomType[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Free beds by room size">
      {rooms.map((r) => {
        const status = statusOf(r.free);
        return (
          <li key={r.sharing} className={`rounded-full px-2.5 py-1 text-[0.8125rem] font-semibold tabular-nums ${chip[status]}`}>
            {r.sharing === 1 ? "Single" : `${r.sharing} sharing`}
            {r.free !== null && <span className="font-normal">{r.free === 0 ? " · full" : ` · ${r.free} free`}</span>}
            <span className="sr-only">{r.free === null ? `, ${sharingLabel(r.sharing)}: call to check` : ""}</span>
          </li>
        );
      })}
    </ul>
  );
}

const genderPill = (g: "men" | "women") => (
  <span className={`rounded-full px-2 py-0.5 text-[0.75rem] font-semibold text-white ${g === "men" ? "bg-accent" : "bg-[#b8336a]"}`}>{genderShort(g)}</span>
);

/** Free beds for every hostel and room size. Server-rendered, so it is in the page HTML. */
export function AvailabilityBoard({ inventory }: { inventory: Inventory }) {
  const updated = formatUpdated(inventory.updated);
  const rows = hostels.map((h) => {
    const rooms = roomsOf(inventory, h.slug);
    return { h, rooms, free: freeBeds(rooms), from: lowestRent(rooms) };
  });

  return (
    <div>
      <p className="mb-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center text-small text-ink-soft">
        {inventory.live ? (
          <>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ok-soft px-3 py-1 font-semibold text-ok">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" aria-hidden="true" />
              Live from our hostel records
            </span>
            <span>Checked {updated ?? "just now"}. Beds go quickly, so we confirm yours when you enquire.</span>
          </>
        ) : (
          <span>Live bed counts are not available right now. Call or WhatsApp and we will tell you what is free today.</span>
        )}
      </p>

      {/* Desktop: one table */}
      <div className="card hidden overflow-hidden lg:block">
        <table className="w-full table-fixed text-left">
          <caption className="sr-only">Free beds by hostel and room size</caption>
          <thead className="text-white">
            <tr className="bg-ink">
              <th scope="col" className="w-60 px-6 py-4 font-semibold">
                Hostel
              </th>
              <th scope="col" className="px-4 py-4 font-semibold">
                Rooms
              </th>
              <th scope="col" className="w-40 px-4 py-4 font-semibold">
                Free beds
              </th>
              <th scope="col" className="w-44 px-6 py-4 text-right font-semibold">
                Rent from
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ h, rooms, free, from }, i) => (
              <tr key={h.slug} className={i % 2 ? "bg-paper-2" : ""}>
                <th scope="row" className="px-6 py-4 align-top">
                  <Link href={`/hostels/${h.slug}`} className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold underline-offset-4 hover:text-accent hover:underline">
                    {h.area}
                    {genderPill(h.gender)}
                  </Link>
                </th>
                <td className="px-4 py-4">
                  <RoomChips rooms={rooms} />
                </td>
                <td className="px-4 py-4 align-top">
                  <StatusBadge beds={free} />
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-right align-top tabular-nums">
                  {from === null ? <span className="text-ink-soft">Ask us</span> : <><strong>{inr(from)}</strong><span className="text-small text-ink-soft"> /month</span></>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phone and tablet: one card per hostel */}
      <ul className="grid gap-4 sm:grid-cols-2 lg:hidden">
        {rows.map(({ h, rooms, free, from }) => (
          <li key={h.slug} className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-[1.125rem] font-semibold leading-snug">
                <Link href={`/hostels/${h.slug}`} className="flex flex-wrap items-center gap-2">
                  {h.area}
                  {genderPill(h.gender)}
                </Link>
              </h3>
              <StatusBadge beds={free} />
            </div>
            <div className="mt-3">
              <RoomChips rooms={rooms} />
            </div>
            {from !== null && (
              <p className="mt-3 text-small text-ink-soft">
                Rent from <strong className="text-ink tabular-nums">{inr(from)}</strong> a month
              </p>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href={inventory.live ? "/hostels?free=1&sort=availability" : "/hostels"} className="btn btn-accent">
          {inventory.live ? "See rooms with free beds" : "See all rooms and rents"}
        </Link>
        <a href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
          <MessageCircle size={18} aria-hidden="true" />
          Check on WhatsApp
        </a>
      </div>
    </div>
  );
}
