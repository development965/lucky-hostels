"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, CalendarDays, Check, MapPin, MessageCircle, Plus, SlidersHorizontal, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { bedsFor, formatUpdated, statusText, type AvailabilityMap } from "@/lib/availability";
import { amenityLabels, branches, fullAddress, genderLabel, planName, type AmenityKey, type Hostel, type RoomPlan } from "@/lib/data/hostels";
import { StatusBadge } from "./StatusBadge";
import { budgetSteps, emptyFilters, filterableAmenities, fromQuery, search, toQuery, type Filters, type SortKey } from "@/lib/search";
import { inr, waLink, waMessages } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;
const MAX_COMPARE = 3;

/** Finder whose state lives in the URL, so a search can be shared, bookmarked and reached from the hero. */
export function FinderFromUrl({ availability }: { availability: AvailabilityMap }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const filters = fromQuery(new URLSearchParams(params.toString()));
  return (
    <FinderView
      availability={availability}
      anchorId="results"
      filters={filters}
      onChange={(f) => {
        const q = toQuery(f);
        router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
      }}
    />
  );
}

/** Finder with its own state, for embedding in a page (and as the no-JavaScript / loading fallback). */
export function Finder({ initial = emptyFilters, limit, availability }: { initial?: Filters; limit?: number; availability: AvailabilityMap }) {
  const [filters, setFilters] = useState(initial);
  return <FinderView filters={filters} onChange={setFilters} limit={limit} availability={availability} />;
}

type Pick = { hostel: Hostel; plan: RoomPlan };
const pickId = (p: Pick) => `${p.hostel.slug}:${p.plan.id}`;

function Group({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-2.5 text-small font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" className="chip" aria-pressed={on} onClick={onClick}>
      {on && <Check size={15} aria-hidden="true" />}
      {children}
    </button>
  );
}

function FinderView({
  filters: f,
  onChange,
  limit,
  anchorId,
  availability,
}: {
  filters: Filters;
  onChange: (f: Filters) => void;
  limit?: number;
  anchorId?: string;
  availability: AvailabilityMap;
}) {
  const hasData = Object.keys(availability.hostels).length > 0;
  const results = search(f, availability);
  const shown = limit ? results.slice(0, limit) : results;
  const [picks, setPicks] = useState<Pick[]>([]);
  const [comparing, setComparing] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const reduce = useReducedMotion();
  const sortId = useId();
  const filtersId = useId();
  const set = (patch: Partial<Filters>) => onChange({ ...f, ...patch });
  const activeCount = [f.area, f.gender, f.budget, f.sharing, f.food, f.free].filter(Boolean).length + f.amenities.length;

  const toggleAmenity = (a: AmenityKey) => set({ amenities: f.amenities.includes(a) ? f.amenities.filter((x) => x !== a) : [...f.amenities, a] });
  const togglePick = (p: Pick) =>
    setPicks((cur) => (cur.some((c) => pickId(c) === pickId(p)) ? cur.filter((c) => pickId(c) !== pickId(p)) : cur.length < MAX_COMPARE ? [...cur, p] : cur));

  const sorts: { value: SortKey; label: string }[] = [
    { value: "suitable", label: "Most suitable" },
    { value: "price-asc", label: "Lowest price" },
    { value: "price-desc", label: "Highest price" },
    ...(hasData ? [{ value: "availability" as SortKey, label: "Most beds free" }] : []),
  ];

  return (
    <div className="grid gap-x-[clamp(1.5rem,4vw,5rem)] gap-y-8 lg:grid-cols-[minmax(17rem,22rem)_1fr]">
      <div>
        <button
          type="button"
          className="btn btn-quiet w-full lg:hidden"
          aria-expanded={showFilters}
          aria-controls={filtersId}
          onClick={() => setShowFilters((s) => !s)}
        >
          <SlidersHorizontal size={18} aria-hidden="true" />
          {showFilters ? "Hide filters" : activeCount ? `Filters (${activeCount} on)` : "Filter the list"}
        </button>
        <form
          id={filtersId}
          aria-label="Filters"
          onSubmit={(e) => e.preventDefault()}
          className={`${showFilters ? "mt-6 flex" : "hidden"} flex-col gap-7 lg:sticky lg:top-24 lg:mt-0 lg:flex`}
        >
          <Group legend="Who is it for?">
            {(["", "men", "women"] as const).map((g) => (
              <Chip
                key={g || "any"}
                on={f.gender === g}
                onClick={() => set({ gender: g })}
              >
                {g ? genderLabel(g) : "Anyone"}
              </Chip>
            ))}
          </Group>
          <Group legend="Preferred location">
            <Chip on={f.area === ""} onClick={() => set({ area: "" })}>
              All branches
            </Chip>
            {branches.map((b) => (
              <Chip key={b.id} on={f.area === b.id} onClick={() => set({ area: b.id })}>
                {b.area}
              </Chip>
            ))}
          </Group>
          <Group legend="Room sharing">
            {([0, 4, 6] as const).map((s) => (
              <Chip key={s} on={f.sharing === s} onClick={() => set({ sharing: s })}>
                {s ? `${s} sharing` : "Either"}
              </Chip>
            ))}
          </Group>
          <Group legend="Food">
            {(["", "with", "without"] as const).map((v) => (
              <Chip key={v || "any"} on={f.food === v} onClick={() => set({ food: v })}>
                {v === "with" ? "Food included" : v === "without" ? "Without food" : "Either"}
              </Chip>
            ))}
          </Group>
          <Group legend="Monthly budget">
            <Chip on={f.budget === 0} onClick={() => set({ budget: 0 })}>
              Any
            </Chip>
            {budgetSteps.map((b) => (
              <Chip key={b} on={f.budget === b} onClick={() => set({ budget: b })}>
                Up to {inr(b)}
              </Chip>
            ))}
          </Group>
          {hasData && (
            <Group legend="Availability">
              <Chip on={f.free} onClick={() => set({ free: !f.free })}>
                Beds free now
              </Chip>
            </Group>
          )}
          <Group legend="Must have">
            {filterableAmenities.map((a) => (
              <Chip key={a} on={f.amenities.includes(a)} onClick={() => toggleAmenity(a)}>
                {amenityLabels[a]}
              </Chip>
            ))}
          </Group>
          <p className="text-small text-ink-soft">
            Wi-Fi, CCTV, a warden, power backup and laundry are at every Lucky hostel, so they are not filters.
          </p>
          {activeCount > 0 && (
            <button type="button" className="link self-start text-small" onClick={() => onChange({ ...emptyFilters, sort: f.sort })}>
              Clear all filters
            </button>
          )}
        </form>
      </div>

      <div id={anchorId} className="min-w-0 scroll-mt-28">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-display text-title" role="status" aria-live="polite">
            {results.length === 0 ? "No hostel matches yet" : `${results.length} ${results.length === 1 ? "hostel fits" : "hostels fit"}`}
          </p>
          <label htmlFor={sortId} className="flex items-center gap-3 text-small font-semibold">
            Sort by
            <select id={sortId} className="field min-h-11 w-auto py-2 pr-9" value={f.sort} onChange={(e) => set({ sort: e.target.value as SortKey })}>
              {sorts.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {results.length === 0 ? (
          <div className="rounded-panel bg-paper-2 p-8 md:p-12">
            <p className="max-w-[44ch] text-lead">
              {f.budget && f.food === "with"
                ? `With-food beds start at ${inr(8000)} a month, so nothing fits under ${inr(f.budget)}. Try a higher budget or a room without food.`
                : "No single hostel has everything you picked. Remove one of the must-haves, or ask us: we may still be able to help."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" className="btn btn-ink" onClick={() => onChange({ ...emptyFilters, sort: f.sort })}>
                Clear filters
              </button>
              <a className="btn btn-wa" href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} aria-hidden="true" />
                Ask on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <ul className="flex flex-col gap-14 md:gap-20">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map(({ hostel: h, plans }, i) => (
                <motion.li
                  key={h.slug}
                  layout={reduce ? false : "position"}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55, ease }}
                >
                  <article className={`grid gap-6 md:grid-cols-12 md:gap-8 ${i % 2 ? "md:[&>a]:order-2" : ""}`}>
                    <Link href={`/hostels/${h.slug}`} className="group md:col-span-5" aria-label={`${h.name}: view details`}>
                      <div className="pic relative aspect-[4/3] md:aspect-[4/5]">
                        <Image src={h.cover.src} alt={h.cover.alt} fill sizes="(min-width: 1024px) 28vw, (min-width: 768px) 40vw, 100vw" className="object-cover" />
                      </div>
                      <p className="caption">{h.cover.caption}</p>
                    </Link>
                    <div className="md:col-span-7">
                      <h3 className="text-title">
                        <Link href={`/hostels/${h.slug}`} className="hover:underline hover:underline-offset-4">
                          {h.name}
                        </Link>
                      </h3>
                      <p className="mt-2 font-semibold text-ink-soft">For {genderLabel(h.gender).toLowerCase()} only</p>
                      <p className="mt-3 flex gap-2 text-small">
                        <MapPin size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                        {fullAddress(h)}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-small text-ink-soft" aria-label="Amenities">
                        {h.amenities.map((a) => (
                          <li key={a} className={f.amenities.includes(a) ? "font-semibold text-ink" : ""}>
                            {amenityLabels[a]}
                          </li>
                        ))}
                      </ul>

                      <ul className="mt-6 flex flex-col gap-2" aria-label="Rooms that match">
                        {plans.map((p) => {
                          const pick = { hostel: h, plan: p };
                          const picked = picks.some((c) => pickId(c) === pickId(pick));
                          const full = !picked && picks.length >= MAX_COMPARE;
                          return (
                            <li key={p.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-2xl bg-paper-2 px-4 py-3">
                              <div>
                                <p className="font-semibold">
                                  {p.sharing} sharing <span className="font-normal text-ink-soft">· {p.food ? "food included" : "without food"}</span>
                                </p>
                                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-small tabular-nums">
                                  <span>{p.price === null ? "Rent on request" : <><strong className="text-[1.0625rem]">{inr(p.price)}</strong> a month</>}</span>
                                  <StatusBadge beds={bedsFor(availability, h.slug, p.id)} />
                                </p>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  className="chip bg-white"
                                  aria-pressed={picked}
                                  disabled={full}
                                  title={full ? "You can compare up to three rooms" : undefined}
                                  onClick={() => togglePick(pick)}
                                >
                                  {picked ? <Check size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
                                  Compare
                                </button>
                                <a
                                  className="btn btn-wa btn-sm"
                                  href={waLink(waMessages.room(p.sharing, p.food, h.area))}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`WhatsApp enquiry: ${planName(p)} at ${h.area}`}
                                >
                                  <MessageCircle size={16} aria-hidden="true" />
                                  Enquire
                                </a>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                      <p className="mt-3 text-small text-ink-soft">
                        {availability.hostels[h.slug]
                          ? `Availability ${availability.sample ? "is sample data" : `updated ${formatUpdated(availability.updated) ?? "recently"}`}. We confirm your bed when you enquire.`
                          : "Rents are our published rate card. Call or WhatsApp to check free beds here."}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <Link href={`/hostels/${h.slug}`} className="btn btn-ink btn-sm">
                          View details
                          <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                        <Link href={`/visit?hostel=${h.slug}`} className="btn btn-quiet btn-sm">
                          <CalendarDays size={16} aria-hidden="true" />
                          Book a visit
                        </Link>
                      </div>
                    </div>
                  </article>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
        {results.length > shown.length && (
          <Link href={`/hostels?${toQuery(f)}#results`} data-cta="see_all_results" className="btn btn-ink mt-12">
            See all {results.length} hostels that fit
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        )}
      </div>

      <AnimatePresence>
        {picks.length > 0 && !comparing && (
          <motion.div
            role="region"
            aria-label="Rooms to compare"
            className="on-ink fixed inset-x-3 bottom-[4.75rem] z-30 mx-auto flex max-w-2xl items-center justify-between gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-white shadow-[0_16px_40px_rgb(12_52_65/0.35)] md:bottom-6"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <p className="text-small font-semibold">
              {picks.length} of {MAX_COMPARE} rooms picked
            </p>
            <div className="flex gap-2">
              <button type="button" className="btn btn-on-ink btn-sm" onClick={() => setPicks([])}>
                Clear
              </button>
              <button type="button" className="btn btn-accent btn-sm" onClick={() => setComparing(true)} disabled={picks.length < 2}>
                {picks.length < 2 ? "Pick one more" : "Compare"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>{comparing && <CompareDialog picks={picks} availability={availability} onClose={() => setComparing(false)} onRemove={togglePick} />}</AnimatePresence>
    </div>
  );
}

function CompareDialog({ picks, availability, onClose, onRemove }: { picks: Pick[]; availability: AvailabilityMap; onClose: () => void; onRemove: (p: Pick) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [onClose]);
  useEffect(() => {
    if (picks.length < 2) onClose();
  }, [picks.length, onClose]);

  const rows: { label: string; value: (p: Pick) => React.ReactNode }[] = [
    { label: "Monthly rent", value: (p) => (p.plan.price === null ? "On request" : <strong className="text-[1.125rem] tabular-nums">{inr(p.plan.price)}</strong>) },
    { label: "Food", value: (p) => (p.plan.food ? (p.hostel.mealsPerDay ? `Included, ${p.hostel.mealsPerDay} meals a day` : "Included") : "Not included") },
    { label: "Sharing", value: (p) => `${p.plan.sharing} persons` },
    { label: "Free beds", value: (p) => statusText(bedsFor(availability, p.hostel.slug, p.plan.id)) },
    { label: "For", value: (p) => genderLabel(p.hostel.gender) },
    { label: "Address", value: (p) => fullAddress(p.hostel) },
    { label: "AC rooms", value: (p) => (p.hostel.amenities.includes("ac") ? "Available, ask for the AC rate" : "Ask us") },
    { label: "Amenities", value: (p) => p.hostel.amenities.filter((a) => a !== "ac").map((a) => amenityLabels[a]).join(", ") },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-end bg-ink/60 md:place-items-center md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="compare-title"
        className="max-h-[88dvh] w-full max-w-5xl overflow-auto rounded-t-panel bg-paper p-5 md:rounded-panel md:p-10"
        initial={{ y: 60 }}
        animate={{ y: 0 }}
        exit={{ y: 60 }}
        transition={{ duration: 0.5, ease }}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 id="compare-title" className="text-title">
            Side by side
          </h2>
          <button ref={closeRef} type="button" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper-2" aria-label="Close comparison" onClick={onClose}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] border-separate border-spacing-0 text-left text-small">
            <thead>
              <tr>
                <th scope="col" className="w-32 pb-4 pr-4 align-bottom font-semibold text-ink-soft">
                  Feature
                </th>
                {picks.map((p) => (
                  <th key={pickId(p)} scope="col" className="pb-4 pr-4 align-bottom">
                    <span className="block font-display text-[1.25rem] font-normal leading-tight">{p.hostel.area}</span>
                    <span className="block font-normal text-ink-soft">{planName(p.plan)}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.label} className={i % 2 === 0 ? "bg-paper-2" : ""}>
                  <th scope="row" className="rounded-l-xl px-3 py-3 align-top font-semibold">
                    {r.label}
                  </th>
                  {picks.map((p, j) => (
                    <td key={pickId(p)} className={`py-3 pr-4 align-top ${j === picks.length - 1 ? "rounded-r-xl" : ""}`}>
                      {r.value(p)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <th scope="row" className="sr-only">
                  Actions
                </th>
                {picks.map((p) => (
                  <td key={pickId(p)} className="pr-4 pt-5 align-top">
                    <div className="flex flex-col items-start gap-2">
                      <a className="btn btn-wa btn-sm" href={waLink(waMessages.room(p.plan.sharing, p.plan.food, p.hostel.area))} target="_blank" rel="noopener noreferrer">
                        <MessageCircle size={16} aria-hidden="true" />
                        Enquire
                      </a>
                      <button type="button" className="link text-small" onClick={() => onRemove(p)}>
                        Remove
                      </button>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
