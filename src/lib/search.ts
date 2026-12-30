import { emptyInventory, freeBeds, lowestRent, roomsOf, type Inventory, type RoomType } from "./availability";
import { areas, everywhere, hostels, type AmenityKey, type Gender, type Hostel } from "./data/hostels";

export type SortKey = "suitable" | "price-asc" | "price-desc" | "availability";

/** Room-size buckets for the filter. 6 means 5 or 6 sharing, 8 means 8 or more. */
export const sharingOptions = [
  { value: 1, label: "Single" },
  { value: 2, label: "2 sharing" },
  { value: 3, label: "3 sharing" },
  { value: 4, label: "4 sharing" },
  { value: 6, label: "5 to 6 sharing" },
  { value: 8, label: "8 or more" },
] as const;

export type Filters = {
  area: string; // area id or ""
  gender: Gender | "";
  budget: number; // maximum monthly rent, 0 = any
  sharing: number; // a sharingOptions value, 0 = any
  amenities: AmenityKey[];
  /** Only room types with a free bed. Has an effect only with live data. */
  free: boolean;
  sort: SortKey;
};

export const emptyFilters: Filters = { area: "", gender: "", budget: 0, sharing: 0, amenities: [], free: false, sort: "suitable" };

export const budgetSteps = [6500, 7000, 7500, 8000, 9000];

/** Amenities only some hostels list, so filtering on them changes the result. */
export const filterableAmenities: AmenityKey[] = [...new Set(hostels.flatMap((h) => h.amenities))].filter((a) => !everywhere.includes(a));

export type Result = { hostel: Hostel; rooms: RoomType[]; minPrice: number | null; free: number | null; score: number };

function sharingMatches(n: number, wanted: number) {
  if (!wanted) return true;
  if (wanted === 6) return n === 5 || n === 6;
  if (wanted === 8) return n >= 8;
  return n === wanted;
}

function roomMatches(r: RoomType, f: Filters, onlyFree: boolean) {
  if (!sharingMatches(r.sharing, f.sharing)) return false;
  // A room without a rent cannot be said to fit a budget.
  if (f.budget && (r.rentFrom === null || r.rentFrom > f.budget)) return false;
  if (onlyFree && !((r.free ?? 0) > 0)) return false;
  return true;
}

export function search(f: Filters, inventory: Inventory = emptyInventory): Result[] {
  const results: Result[] = [];
  // Without live numbers "beds free now" cannot be answered, so it is ignored rather than hiding every room.
  const onlyFree = f.free && inventory.live;
  for (const hostel of hostels) {
    if (f.area && hostel.areaId !== f.area) continue;
    if (f.gender && hostel.gender !== f.gender) continue;
    if (!f.amenities.every((a) => hostel.amenities.includes(a))) continue;
    const all = roomsOf(inventory, hostel.slug);
    const narrowing = f.sharing || f.budget || onlyFree;
    const rooms = all.filter((r) => roomMatches(r, f, onlyFree));
    // With no room data at all (database and snapshot both missing) keep the hostel, unless the visitor narrowed rooms down.
    if (narrowing ? rooms.length === 0 : all.length > 0 && rooms.length === 0) continue;
    // "Most suitable": hostels with a published address and their own notice come first.
    const score = hostel.flyerAmenities.length + (hostel.addressVerified ? 2 : 0) + f.amenities.length * 2;
    results.push({ hostel, rooms, minPrice: lowestRent(rooms), free: freeBeds(rooms), score });
  }
  const price = (r: Result, fallback: number) => r.minPrice ?? fallback;
  switch (f.sort) {
    case "price-asc":
      results.sort((a, b) => price(a, Infinity) - price(b, Infinity));
      break;
    case "price-desc":
      results.sort((a, b) => price(b, -1) - price(a, -1));
      break;
    case "availability":
      results.sort((a, b) => (b.free ?? -1) - (a.free ?? -1));
      break;
    default:
      results.sort((a, b) => b.score - a.score);
  }
  return results;
}

export function toQuery(f: Filters) {
  const q = new URLSearchParams();
  if (f.area) q.set("area", f.area);
  if (f.gender) q.set("for", f.gender);
  if (f.budget) q.set("budget", String(f.budget));
  if (f.sharing) q.set("sharing", String(f.sharing));
  if (f.amenities.length) q.set("amenities", f.amenities.join(","));
  if (f.free) q.set("free", "1");
  if (f.sort !== "suitable") q.set("sort", f.sort);
  return q.toString();
}

export function fromQuery(q: URLSearchParams): Filters {
  const area = q.get("area") ?? "";
  const gender = q.get("for");
  const sharing = Number(q.get("sharing"));
  const budget = Number(q.get("budget"));
  const sort = q.get("sort") as SortKey | null;
  return {
    area: areas.some((a) => a.id === area) ? area : "",
    gender: gender === "men" || gender === "women" ? gender : "",
    budget: budgetSteps.includes(budget) ? budget : 0,
    sharing: sharingOptions.some((o) => o.value === sharing) ? sharing : 0,
    amenities: (q.get("amenities") ?? "").split(",").filter((a): a is AmenityKey => filterableAmenities.includes(a as AmenityKey)),
    free: q.get("free") === "1",
    sort: sort && ["price-asc", "price-desc", "availability"].includes(sort) ? sort : "suitable",
  };
}
