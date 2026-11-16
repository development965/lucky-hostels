import "server-only";
import { cacheLife } from "next/cache";
import type { AvailabilityMap } from "../availability";
import { hostels, ratePlans } from "../data/hostels";
import local from "../data/availability.json";
import sample from "../data/availability.sample.json";

/**
 * Where room availability comes from, in order:
 *
 * 1. AVAILABILITY_CSV_URL: a Google Sheet "published to the web" as CSV (or any CSV URL)
 *    with the columns  hostel, room, beds, updated
 *    e.g.  velachery-girls-hostel, 4-food, 3, 2026-11-16
 *    The warden edits the sheet on a phone; the site picks it up within 5 minutes.
 * 2. DEMO_AVAILABILITY=1: the bundled sample numbers, labelled "Sample data" on the site.
 * 3. src/lib/data/availability.json: numbers typed in by hand and deployed with the site.
 *
 * Unknown hostels and room ids are ignored, so a typo can never show a wrong room.
 */
const slugs = new Set(hostels.map((h) => h.slug));
const planIds = new Set(ratePlans.map((p) => p.id));

function clean(hostelsIn: Record<string, Record<string, unknown>>): AvailabilityMap["hostels"] {
  const out: AvailabilityMap["hostels"] = {};
  for (const [slug, rooms] of Object.entries(hostelsIn ?? {})) {
    if (!slugs.has(slug) || !rooms) continue;
    for (const [room, beds] of Object.entries(rooms)) {
      const n = Number(beds);
      if (!planIds.has(room) || !Number.isInteger(n) || n < 0) continue;
      (out[slug] ??= {})[room] = n;
    }
  }
  return out;
}

function parseCsv(text: string): AvailabilityMap {
  const rows = text
    .trim()
    .split(/\r?\n/)
    .map((r) => r.split(",").map((c) => c.trim().replace(/^"|"$/g, "")));
  const head = rows.shift()?.map((h) => h.toLowerCase()) ?? [];
  const col = (name: string) => head.indexOf(name);
  const [h, r, b, u] = [col("hostel"), col("room"), col("beds"), col("updated")];
  const raw: Record<string, Record<string, unknown>> = {};
  let updated: string | null = null;
  for (const row of rows) {
    if (!row[h] || !row[r] || row[b] === "" || row[b] === undefined) continue;
    (raw[row[h]] ??= {})[row[r]] = row[b];
    if (u >= 0 && /^\d{4}-\d{2}-\d{2}/.test(row[u] ?? "") && (!updated || row[u] > updated)) updated = row[u].slice(0, 10);
  }
  return { updated, sample: false, hostels: clean(raw) };
}

export async function getAvailability(): Promise<AvailabilityMap> {
  "use cache";
  cacheLife("minutes");

  const url = process.env.AVAILABILITY_CSV_URL;
  if (url) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
      if (res.ok) return parseCsv(await res.text());
      console.error("[availability] sheet responded", res.status);
    } catch (err) {
      console.error("[availability] could not read the sheet", err);
    }
    return { updated: null, sample: false, hostels: {} };
  }
  if (process.env.DEMO_AVAILABILITY === "1") {
    return { updated: sample.updated, sample: true, hostels: clean(sample.hostels) };
  }
  return { updated: local.updated, sample: false, hostels: clean(local.hostels as Record<string, Record<string, unknown>>) };
}
