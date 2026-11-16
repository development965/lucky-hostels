import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { bedsFor, formatUpdated, type AvailabilityMap } from "@/lib/availability";
import { branches, genderShort, hostels, ratePlans } from "@/lib/data/hostels";
import { inr, waLink, waMessages } from "@/lib/site";
import { StatusBadge } from "./StatusBadge";

const plans = [...ratePlans].sort((a, b) => a.sharing - b.sharing || Number(a.food) - Number(b.food));
const planLabel = (p: (typeof plans)[number]) => `${p.sharing} sharing, ${p.food ? "with food" : "no food"}`;

/** Free beds for every branch, hostel and room type. Server-rendered, so it is in the page HTML. */
export function AvailabilityBoard({ availability, only }: { availability: AvailabilityMap; only?: string }) {
  const updated = formatUpdated(availability.updated);
  const hasData = Object.keys(availability.hostels).length > 0;
  const list = branches.filter((b) => !only || b.id === only);

  return (
    <div>
      <p className="mb-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-small text-ink-soft">
        {availability.sample && <span className="rounded-full bg-warn-soft px-3 py-1 font-semibold text-warn">Sample data, not real availability</span>}
        {hasData ? <span>Last updated {updated ?? "recently"}. Beds can go quickly, so we confirm yours when you enquire.</span> : <span>Availability has not been published yet. Call or WhatsApp and we will tell you what is free today.</span>}
      </p>

      {/* Desktop: one table */}
      <div className="card hidden overflow-hidden lg:block">
        <table className="w-full text-left">
          <caption className="sr-only">Free beds by branch, hostel and room type</caption>
          <thead className="bg-ink text-white">
            <tr>
              <th scope="col" className="px-6 py-4 font-semibold">
                Branch
              </th>
              <th scope="col" className="px-4 py-4 font-semibold">
                Hostel
              </th>
              {plans.map((p) => (
                <th key={p.id} scope="col" className="px-4 py-4 font-semibold">
                  {planLabel(p)}
                  <span className="block text-[0.8125rem] font-normal text-white/70">{p.price === null ? "Rent on request" : `${inr(p.price)} / month`}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((b, bi) =>
              hostels
                .filter((h) => h.branch === b.id)
                .map((h, i) => (
                  <tr key={h.slug} className={bi % 2 ? "bg-paper-2" : ""}>
                    {i === 0 && (
                      <th scope="rowgroup" rowSpan={2} className="px-6 py-4 align-top font-display text-[1.125rem] font-semibold">
                        {b.area}
                      </th>
                    )}
                    <th scope="row" className="px-4 py-3.5 font-semibold">
                      <Link href={`/hostels/${h.slug}`} className="underline-offset-4 hover:text-accent hover:underline">
                        {genderShort(h.gender)}
                      </Link>
                    </th>
                    {plans.map((p) => (
                      <td key={p.id} className="px-4 py-3.5">
                        <StatusBadge beds={bedsFor(availability, h.slug, p.id)} />
                      </td>
                    ))}
                  </tr>
                )),
            )}
          </tbody>
        </table>
      </div>

      {/* Phone and tablet: one card per hostel */}
      <ul className="grid gap-4 sm:grid-cols-2 lg:hidden">
        {list.flatMap((b) =>
          hostels
            .filter((h) => h.branch === b.id)
            .map((h) => (
              <li key={h.slug} className="card p-5">
                <h3 className="font-display text-[1.125rem] font-semibold">
                  <Link href={`/hostels/${h.slug}`}>
                    {b.area} <span className="text-accent">{genderShort(h.gender)}</span>
                  </Link>
                </h3>
                <dl className="mt-3 flex flex-col gap-2.5">
                  {plans.map((p) => (
                    <div key={p.id} className="flex items-center justify-between gap-3">
                      <dt className="text-small">{planLabel(p)}</dt>
                      <dd>
                        <StatusBadge beds={bedsFor(availability, h.slug, p.id)} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            )),
        )}
      </ul>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/hostels?free=1" className="btn btn-accent">
          See rooms with free beds
        </Link>
        <a href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
          <MessageCircle size={18} aria-hidden="true" />
          Check on WhatsApp
        </a>
      </div>
    </div>
  );
}
