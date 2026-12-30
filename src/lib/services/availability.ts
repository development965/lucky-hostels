import "server-only";
import type mysql from "mysql2/promise";
import { cacheLife } from "next/cache";
import type { Inventory, RoomType } from "../availability";
import { hostels } from "../data/hostels";
import snapshot from "../data/rooms.snapshot.json";
import { db, hasDatabase } from "./db";

/**
 * Room types, rents and free beds, read straight from the hostel-management
 * database (MySQL on Hostinger). Only counts and rents are read: no resident's
 * name, phone or ID ever leaves this function.
 *
 * Connection: DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, and DB_SSL=1 when connecting over the internet.
 * Without them, or when the database cannot be reached, the site falls back to
 * src/lib/data/rooms.snapshot.json (room types and rents, free beds unknown), so
 * every room still shows a rent and "Call to check" instead of a wrong number.
 *
 * How free beds are counted, per room:
 *   free = capacity - active residents assigned to that room
 * Then, per hostel, residents who are active and were billed this month or last
 * month but have no room assigned are taken off the free beds too, so a bed is
 * never shown free when someone is probably sleeping in it.
 */

const bySlug = new Map(hostels.map((h) => [h.dbId, h.slug]));

/** "2026-11" for a date, in Chennai time. */
function monthKey(d: Date) {
  return d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }).slice(0, 7);
}

type RoomRow = { b: string; cap: number; rent: number | null; occ: number };
type CountRow = { b: string; n: number };

async function readDatabase(): Promise<Inventory> {
  const now = new Date();
  const today = now.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  const thisMonth = monthKey(now);
  const lastMonth = monthKey(new Date(now.getTime() - 31 * 24 * 3600 * 1000));
  const stillHere = "o.active = 1 AND (o.leave_date IS NULL OR o.leave_date = '' OR o.leave_date > ?)";

  const [rooms] = await db().query<(RoomRow & mysql.RowDataPacket)[]>(
    `SELECT r.branch_id AS b, r.capacity AS cap, NULLIF(r.rent, 0) AS rent,
            (SELECT COUNT(*) FROM occupants o WHERE o.room_id = r.id AND ${stillHere}) AS occ
       FROM rooms r
      WHERE r.capacity > 0`,
    [today],
  );
  const [unplaced] = await db().query<(CountRow & mysql.RowDataPacket)[]>(
    `SELECT o.branch_id AS b, COUNT(*) AS n
       FROM occupants o
      WHERE ${stillHere} AND o.room_id IS NULL
        AND EXISTS (SELECT 1 FROM fee_records f WHERE f.occupant_id = o.id AND f.month_key IN (?, ?))
      GROUP BY o.branch_id`,
    [today, thisMonth, lastMonth],
  );

  const out: Record<string, Map<number, RoomType>> = {};
  for (const r of rooms) {
    const slug = bySlug.get(r.b);
    if (!slug) continue;
    const cap = Number(r.cap);
    const rent = r.rent === null ? null : Number(r.rent);
    const types = (out[slug] ??= new Map());
    const t = types.get(cap) ?? { sharing: cap, rentFrom: null, rentTo: null, rooms: 0, beds: 0, free: 0 };
    t.rooms += 1;
    t.beds += cap;
    t.free = (t.free ?? 0) + Math.max(cap - Number(r.occ), 0);
    if (rent !== null) {
      t.rentFrom = t.rentFrom === null ? rent : Math.min(t.rentFrom, rent);
      t.rentTo = t.rentTo === null ? rent : Math.max(t.rentTo, rent);
    }
    types.set(cap, t);
  }

  const result: Inventory["hostels"] = {};
  for (const [slug, types] of Object.entries(out)) {
    result[slug] = [...types.values()].sort((a, b) => a.sharing - b.sharing);
  }
  // Residents without a room still take a bed: remove one from the room size with the most free beds.
  for (const u of unplaced) {
    const list = result[bySlug.get(u.b) ?? ""];
    if (!list) continue;
    for (let i = 0; i < Number(u.n); i++) {
      const most = list.reduce<RoomType | null>((m, t) => ((t.free ?? 0) > (m?.free ?? 0) ? t : m), null);
      if (!most) break;
      most.free = (most.free ?? 0) - 1;
    }
  }
  return { updated: now.toISOString(), live: true, hostels: result };
}

function fromSnapshot(): Inventory {
  return { updated: snapshot.updated, live: false, hostels: snapshot.hostels as Inventory["hostels"] };
}

export async function getInventory(): Promise<Inventory> {
  "use cache";
  cacheLife("minutes");

  if (!hasDatabase()) return fromSnapshot();
  try {
    return await readDatabase();
  } catch (err) {
    console.error("[availability] could not read the hostel database:", (err as Error).message);
    return fromSnapshot();
  }
}
