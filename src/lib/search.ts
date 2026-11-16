import { bedsFor, emptyAvailability, totalBeds, type AvailabilityMap } from "./availability";
import { branches, hostels, type AmenityKey, type Gender, type Hostel, type RoomPlan } from "./data/hostels";

export type SortKey = "suitable" | "price-asc" | "price-desc" | "availability";

export type Filters = {
  area: string; // branch id or ""
  gender: Gender | "";
  budget: number | 0; // maximum monthly rent, 0 = any
  sharing: 4 | 6 | 0;
  food: "with" | "without" | "";
  amenities: AmenityKey[];
  /** Only rooms with a free bed. Has an effect only when availability is reported. */
  free: boolean;
  sort: SortKey;
};

export const emptyFilters: Filters = { area: "", gender: "", budget: 0, sharing: 0, food: "", amenities: [], free: false, sort: "suitable" };

export const budgetSteps = [6500, 7000, 8000];

/** Amenities that differ between properties, so filtering on them changes the result. */
export const filterableAmenities: AmenityKey[] = ["ac", "attachedBath", "housekeeping", "geyser", "water"];

export type Result = { hostel: Hostel; plans: RoomPlan[]; minPrice: number | null; score: number };

function planMatches(p: RoomPlan, f: Filters) {
  if (f.sharing && p.sharing !== f.sharing) return false;
  if (f.food === "with" && !p.food) return false;
  if (f.food === "without" && p.food) return false;
  // A plan without a published price cannot be said to fit a budget.
  if (f.budget && (p.price === null || p.price > f.budget)) return false;
  return true;
}

export function search(f: Filters, availability: AvailabilityMap = emptyAvailability): Result[] {
  const results: Result[] = [];
  for (const hostel of hostels) {
    if (f.area && hostel.branch !== f.area) continue;
    if (f.gender && hostel.gender !== f.gender) continue;
    if (!f.amenities.every((a) => hostel.amenities.includes(a))) continue;
    const plans = hostel.plans.filter((p) => planMatches(p, f) && (!f.free || (bedsFor(availability, hostel.slug, p.id) ?? 0) > 0));
    if (plans.length === 0) continue;
    const priced = plans.flatMap((p) => (p.price === null ? [] : [p.price]));
    const minPrice = priced.length ? Math.min(...priced) : null;
    // "Most suitable": properties whose own notices confirm more of what was asked come first.
    const score = hostel.flyerAmenities.length + (hostel.addressVerified ? 1 : 0) + f.amenities.length * 2;
    results.push({ hostel, plans, minPrice, score });
  }
  const price = (r: Result, fallback: number) => r.minPrice ?? fallback;
  switch (f.sort) {
    case "price-asc":
      results.sort((a, b) => price(a, Infinity) - price(b, Infinity));
      results.forEach((r) => r.plans.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity)));
      break;
    case "price-desc":
      results.sort((a, b) => price(b, -1) - price(a, -1));
      results.forEach((r) => (r.plans = [...r.plans].sort((a, b) => (b.price ?? -1) - (a.price ?? -1))));
      break;
    case "availability":
      results.sort((a, b) => (totalBeds(availability, b.hostel, b.plans) ?? -1) - (totalBeds(availability, a.hostel, a.plans) ?? -1));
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
  if (f.food) q.set("food", f.food);
  if (f.amenities.length) q.set("amenities", f.amenities.join(","));
  if (f.free) q.set("free", "1");
  if (f.sort !== "suitable") q.set("sort", f.sort);
  return q.toString();
}

export function fromQuery(q: URLSearchParams): Filters {
  const area = q.get("area") ?? "";
  const gender = q.get("for");
  const sharing = Number(q.get("sharing"));
  const food = q.get("food");
  const budget = Number(q.get("budget"));
  const sort = q.get("sort") as SortKey | null;
  return {
    area: branches.some((b) => b.id === area) ? area : "",
    gender: gender === "men" || gender === "women" ? gender : "",
    budget: budgetSteps.includes(budget) ? budget : 0,
    sharing: sharing === 4 || sharing === 6 ? sharing : 0,
    food: food === "with" || food === "without" ? food : "",
    amenities: (q.get("amenities") ?? "").split(",").filter((a): a is AmenityKey => filterableAmenities.includes(a as AmenityKey)),
    free: q.get("free") === "1",
    sort: sort && ["price-asc", "price-desc", "availability"].includes(sort) ? sort : "suitable",
  };
}
