import Link from "next/link";
import { freeBeds, rentText, roomsOf, sharingLabel, type Inventory, type RoomType } from "@/lib/availability";
import type { Hostel } from "@/lib/data/hostels";
import { inr } from "@/lib/site";
import { StatusBadge } from "./StatusBadge";

type Row = { sharing: number; rent: Pick<RoomType, "rentFrom" | "rentTo">; free: number | null; at: Hostel[] };

function rowsFor(inventory: Inventory, list: Hostel[]): Row[] {
  const map = new Map<number, { rooms: RoomType[]; at: Hostel[] }>();
  for (const h of list) {
    for (const r of roomsOf(inventory, h.slug)) {
      const row = map.get(r.sharing) ?? { rooms: [], at: [] };
      row.rooms.push(r);
      row.at.push(h);
      map.set(r.sharing, row);
    }
  }
  return [...map.entries()]
    .sort(([a], [b]) => a - b)
    .map(([sharing, { rooms, at }]) => {
      const froms = rooms.flatMap((r) => (r.rentFrom === null ? [] : [r.rentFrom]));
      const tos = rooms.flatMap((r) => (r.rentTo === null ? [] : [r.rentTo]));
      return {
        sharing,
        rent: { rentFrom: froms.length ? Math.min(...froms) : null, rentTo: tos.length ? Math.max(...tos) : null },
        free: freeBeds(rooms),
        at,
      };
    });
}

/** Monthly rent by room size across several hostels, with where each size is offered. */
export function RentTable({ inventory, hostels }: { inventory: Inventory; hostels: Hostel[] }) {
  const rows = rowsFor(inventory, hostels);
  if (!rows.length) return <p className="text-lead">Call or WhatsApp us for room types and rents.</p>;
  return (
    <table className="w-full text-left">
      <caption className="sr-only">Monthly rent by room size</caption>
      <thead className="hidden text-small text-ink-soft md:table-header-group">
        <tr>
          <th scope="col" className="pb-3 pr-4 font-semibold">
            Room
          </th>
          <th scope="col" className="pb-3 pr-4 font-semibold">
            Monthly rent
          </th>
          {inventory.live && (
            <th scope="col" className="pb-3 pr-4 font-semibold">
              Free now
            </th>
          )}
          <th scope="col" className="pb-3 font-semibold">
            Available at
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.sharing} className="flex flex-col gap-1.5 border-t border-ink/10 py-4 md:table-row">
            <th scope="row" className="whitespace-nowrap font-display text-[1.125rem] font-semibold md:py-4 md:pr-6">
              {sharingLabel(r.sharing)}
            </th>
            <td className="whitespace-nowrap tabular-nums md:py-4 md:pr-6">
              <strong>{rentText(r.rent, inr)}</strong>
            </td>
            {inventory.live && (
              <td className="md:py-4 md:pr-4">
                <StatusBadge beds={r.free} />
              </td>
            )}
            <td className="text-small text-ink-soft md:py-4">
              {r.at.map((h, i) => (
                <span key={h.slug}>
                  {i > 0 && <span aria-hidden="true"> · </span>}
                  <Link href={`/hostels/${h.slug}`} className="underline-offset-4 hover:text-accent hover:underline">
                    {h.area}
                  </Link>
                </span>
              ))}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
