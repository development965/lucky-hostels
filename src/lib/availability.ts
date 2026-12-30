/**
 * Room types, rents and free beds per hostel, as read from the hostel-management
 * database. Safe to use in client components: it is plain data plus helpers.
 */

/** All rooms of one size in one hostel, e.g. every 4-sharing room at Velachery. */
export type RoomType = {
  /** People per room. 1 = single room. */
  sharing: number;
  /** Lowest and highest monthly rent for this room size, or null when no rent is entered. */
  rentFrom: number | null;
  rentTo: number | null;
  rooms: number;
  beds: number;
  /** Free beds right now, or null when the database could not be read. */
  free: number | null;
};

export type Inventory = {
  /** ISO time the database was read, or the date of the bundled snapshot. */
  updated: string | null;
  /** true = read from the database just now. false = bundled snapshot of rooms and rents, no free beds. */
  live: boolean;
  hostels: Record<string, RoomType[]>;
};

export const emptyInventory: Inventory = { updated: null, live: false, hostels: {} };

export type Status = "available" | "few" | "full" | "unknown";

/** Three beds or fewer counts as "filling fast". */
export const FEW_BEDS = 3;

export const roomsOf = (inv: Inventory, slug: string): RoomType[] => inv.hostels[slug] ?? [];

/** Total free beds across the given room types, or null if any of them is unknown. */
export function freeBeds(rooms: RoomType[]): number | null {
  if (!rooms.length || rooms.some((r) => r.free === null)) return null;
  return rooms.reduce((n, r) => n + (r.free ?? 0), 0);
}

export const hostelFree = (inv: Inventory, slug: string) => freeBeds(roomsOf(inv, slug));

/** Lowest rent among the given room types. */
export function lowestRent(rooms: RoomType[]): number | null {
  const rents = rooms.flatMap((r) => (r.rentFrom === null ? [] : [r.rentFrom]));
  return rents.length ? Math.min(...rents) : null;
}

export function highestRent(rooms: RoomType[]): number | null {
  const rents = rooms.flatMap((r) => (r.rentTo === null ? [] : [r.rentTo]));
  return rents.length ? Math.max(...rents) : null;
}

export const allRooms = (inv: Inventory) => Object.values(inv.hostels).flat();

export const sharingLabel = (n: number) => (n === 1 ? "Single room" : `${n} sharing`);

export const sharingNote = (n: number) => (n === 1 ? "A room to yourself." : n === 2 ? "Two people to a room." : `${n} people to a room.`);

/** "Single to 12 sharing", "2 to 6 sharing", "4 sharing" */
export function sharingRange(rooms: RoomType[]): string | null {
  if (!rooms.length) return null;
  const sizes = rooms.map((r) => r.sharing);
  const lo = Math.min(...sizes);
  const hi = Math.max(...sizes);
  if (lo === hi) return sharingLabel(lo);
  return `${lo === 1 ? "Single" : lo} to ${hi} sharing`;
}

export function statusOf(beds: number | null): Status {
  if (beds === null) return "unknown";
  if (beds === 0) return "full";
  return beds <= FEW_BEDS ? "few" : "available";
}

export function statusText(beds: number | null): string {
  switch (statusOf(beds)) {
    case "unknown":
      return "Call to check";
    case "full":
      return "Full";
    case "few":
      return `${beds} ${beds === 1 ? "bed" : "beds"} left`;
    default:
      return `${beds} beds free`;
  }
}

/** "17 Nov, 2:45 pm" in Chennai time. */
export function formatUpdated(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true });
}

export const rentText = (r: Pick<RoomType, "rentFrom" | "rentTo">, inr: (n: number) => string) =>
  r.rentFrom === null ? "Rent on request" : r.rentTo !== null && r.rentTo !== r.rentFrom ? `${inr(r.rentFrom)} to ${inr(r.rentTo)}` : inr(r.rentFrom);
