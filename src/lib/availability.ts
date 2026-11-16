import type { Hostel, RoomPlan } from "./data/hostels";

/**
 * Free beds per hostel and room type.
 * hostels[slug][planId] = number of free beds. A missing entry means "not reported",
 * and the site then says "Call to check" instead of guessing.
 */
export type AvailabilityMap = {
  /** ISO date the numbers were last updated, or null when nothing has been entered. */
  updated: string | null;
  /** true when the numbers are the bundled sample, shown only while DEMO_AVAILABILITY=1. */
  sample: boolean;
  hostels: Record<string, Record<string, number>>;
};

export const emptyAvailability: AvailabilityMap = { updated: null, sample: false, hostels: {} };

export type Status = "available" | "few" | "full" | "unknown";

/** Three beds or fewer counts as "filling fast". */
export const FEW_BEDS = 3;

export function bedsFor(map: AvailabilityMap, slug: string, planId: string): number | null {
  const n = map.hostels[slug]?.[planId];
  return typeof n === "number" && n >= 0 ? n : null;
}

export function statusOf(beds: number | null): Status {
  if (beds === null) return "unknown";
  if (beds === 0) return "full";
  return beds <= FEW_BEDS ? "few" : "available";
}

/** Total free beds across the given room types, or null if none of them is reported. */
export function totalBeds(map: AvailabilityMap, hostel: Hostel, plans: RoomPlan[] = hostel.plans): number | null {
  const known = plans.map((p) => bedsFor(map, hostel.slug, p.id)).filter((n): n is number => n !== null);
  return known.length ? known.reduce((a, b) => a + b, 0) : null;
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
      return `${beds} beds available`;
  }
}

export function formatUpdated(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(`${iso.slice(0, 10)}T00:00:00`);
  return Number.isNaN(d.getTime()) ? null : d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}
