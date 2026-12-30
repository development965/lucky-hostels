"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Inventory } from "@/lib/availability";
import { areas } from "@/lib/data/hostels";
import { budgetSteps, emptyFilters, search, sharingOptions, toQuery, type Filters } from "@/lib/search";
import { inr } from "@/lib/site";

/** The hero search. It runs the real search as you choose, so the button already knows the answer. */
export function HeroSearch({ inventory }: { inventory: Inventory }) {
  const router = useRouter();
  const [f, setF] = useState<Filters>(emptyFilters);
  const count = search(f, inventory).length;
  const set = (patch: Partial<Filters>) => setF((prev) => ({ ...prev, ...patch }));

  const cell = "flex min-w-0 flex-1 flex-col gap-0.5 px-4 py-2.5 lg:px-5";
  const label = "text-[0.8125rem] font-semibold text-ink-soft";
  const select = "w-full min-w-0 appearance-none truncate bg-transparent py-1 pr-5 text-[1.0625rem] font-semibold text-ink outline-none";

  return (
    <form
      role="search"
      aria-label="Find a hostel"
      className="rounded-[2rem] bg-white p-2.5 shadow-[0_24px_60px_-18px_rgb(8_40_64/0.45)]"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(`/hostels?${toQuery(f)}#results`);
      }}
    >
      <div className="grid grid-cols-2 gap-y-1 lg:flex lg:items-stretch">
        <label className={`${cell} rounded-2xl focus-within:bg-paper`}>
          <span className={label}>Who is it for?</span>
          <select
            className={select}
            value={f.gender}
            onChange={(e) => set({ gender: e.target.value as Filters["gender"] })}
          >
            <option value="">Anyone</option>
            <option value="men">Boys and men</option>
            <option value="women">Girls and women</option>
          </select>
        </label>
        <label className={`${cell} rounded-2xl focus-within:bg-paper`}>
          <span className={label}>Location</span>
          <select className={select} value={f.area} onChange={(e) => set({ area: e.target.value })}>
            <option value="">All of Chennai</option>
            {areas.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </label>
        <label className={`${cell} rounded-2xl focus-within:bg-paper`}>
          <span className={label}>Monthly budget</span>
          <select className={select} value={f.budget} onChange={(e) => set({ budget: Number(e.target.value) })}>
            <option value={0}>Any budget</option>
            {budgetSteps.map((b) => (
              <option key={b} value={b}>
                Up to {inr(b)}
              </option>
            ))}
          </select>
        </label>
        <label className={`${cell} rounded-2xl focus-within:bg-paper`}>
          <span className={label}>Room sharing</span>
          <select className={select} value={f.sharing} onChange={(e) => set({ sharing: Number(e.target.value) })}>
            <option value={0}>Any sharing</option>
            {sharingOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" data-cta="search_hostels" className="btn btn-accent col-span-2 mt-1 min-h-14 lg:mt-0 lg:min-w-52 lg:px-7" disabled={count === 0}>
          <Search size={18} aria-hidden="true" />
          <span aria-live="polite">{count === 0 ? "No match, change a choice" : `Show ${count} ${count === 1 ? "hostel" : "hostels"}`}</span>
        </button>
      </div>
    </form>
  );
}
