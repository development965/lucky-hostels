import { MessageCircle } from "lucide-react";
import { rentText, sharingLabel, sharingNote, type RoomType } from "@/lib/availability";
import type { Hostel } from "@/lib/data/hostels";
import { inr, waLink, waMessages } from "@/lib/site";
import { StatusBadge } from "./StatusBadge";

/** Every room size at one hostel: rent, number of rooms and free beds, straight from the hostel records. */
export function RoomList({ hostel, rooms }: { hostel: Hostel; rooms: RoomType[] }) {
  if (!rooms.length) {
    return <p className="text-lead">Room types for this hostel are not listed yet. Call or WhatsApp and we will tell you what is free and the rent.</p>;
  }
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {rooms.map((r) => (
        <li key={r.sharing} className="card flex flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-[1.25rem] font-semibold">{sharingLabel(r.sharing)}</h3>
            <StatusBadge beds={r.free} />
          </div>
          <p className="mt-1 text-small text-ink-soft">
            {sharingNote(r.sharing)} {r.rooms} {r.rooms === 1 ? "room" : "rooms"} of this size here.
          </p>
          <p className="mt-4 tabular-nums">
            <strong className="font-display text-[1.375rem] font-semibold">{rentText(r, inr)}</strong>
            {r.rentFrom !== null && <span className="text-small text-ink-soft"> / month</span>}
          </p>
          <a
            className="link mt-auto inline-flex items-center gap-1.5 pt-4 text-small"
            href={waLink(waMessages.room(r.sharing, hostel.area))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about a ${sharingLabel(r.sharing).toLowerCase()} at ${hostel.area} on WhatsApp`}
          >
            <MessageCircle size={15} aria-hidden="true" />
            Enquire about this room
          </a>
        </li>
      ))}
    </ul>
  );
}
