import { MessageCircle } from "lucide-react";
import { bedsFor, type AvailabilityMap } from "@/lib/availability";
import { ratePlans, type Hostel } from "@/lib/data/hostels";
import { StatusBadge } from "./StatusBadge";
import { inr, waLink, waMessages } from "@/lib/site";

/** Prices set like a menu: name left, rent right, one line of plain explanation under it. */
export function RateCard({ hostel, availability }: { hostel?: Hostel; availability?: AvailabilityMap }) {
  const groups = [4, 6] as const;
  return (
    <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
      {groups.map((s) => (
        <div key={s}>
          <h3 className="text-title">{s} sharing</h3>
          <p className="mt-1 text-small text-ink-soft">{s === 4 ? "Four people to a room, in bunk beds." : "Six people to a room, in bunk beds."}</p>
          <ul className="mt-6 flex flex-col gap-6">
            {ratePlans
              .filter((p) => p.sharing === s)
              .sort((a, b) => Number(a.food) - Number(b.food))
              .map((p) => (
                <li key={p.id}>
                  <div className="flex items-baseline justify-between gap-6 text-[1.25rem]">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold">
                      {p.food ? "With food" : "Without food"}
                      {hostel && availability && <StatusBadge beds={bedsFor(availability, hostel.slug, p.id)} />}
                    </span>
                    <span className="tabular-nums">
                      {p.price === null ? (
                        <span className="text-body text-ink-soft">Ask us</span>
                      ) : (
                        <>
                          <strong>{inr(p.price)}</strong>
                          <span className="text-small text-ink-soft"> / month</span>
                        </>
                      )}
                    </span>
                  </div>
                  <p className="mt-1 max-w-[38ch] text-small text-ink-soft">
                    {p.price === null
                      ? "We offer it, but the rent is not on our rate card yet. Message us for today's price."
                      : p.food
                        ? "Your bed, the hostel's amenities and homely meals."
                        : "Your bed and the hostel's amenities. You arrange your own meals."}
                  </p>
                  <a
                    className="link mt-3 inline-flex items-center gap-1.5 text-small"
                    href={waLink(waMessages.room(p.sharing, p.food, hostel?.area))}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire about ${s} sharing ${p.food ? "with" : "without"} food on WhatsApp`}
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    Enquire about this room
                  </a>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
