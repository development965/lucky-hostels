import type { Metadata } from "next";
import { ClosingCta } from "@/components/ClosingCta";
import { Faq } from "@/components/Faq";
import { PageIntro } from "@/components/PageIntro";
import { PropertyRows } from "@/components/PropertyRows";
import { RentTable } from "@/components/RentTable";
import { Reveal } from "@/components/Reveal";
import { faqs, hostels, inWords } from "@/lib/data/hostels";
import { getInventory } from "@/lib/services/availability";

const items = hostels.filter((h) => h.gender === "women");
const places = items.map((h) => h.area);
const placeList = `${places.slice(0, -1).join(", ")} and ${places.at(-1)}`;
const description = `Lucky girls' and women's hostels in ${placeList}, Chennai. Girls-only rooms with homely food, Wi-Fi, CCTV and a warden, with the rent and free beds for every room.`;

export const metadata: Metadata = {
  title: "Women's Hostels and Girls' PG in Chennai",
  description,
  alternates: { canonical: "/womens-hostels" },
  openGraph: { url: "/womens-hostels", title: "Women's Hostels and Girls' PG in Chennai | Lucky Hostels", description },
};

export default async function Page() {
  const inventory = await getInventory();
  return (
    <>
      <PageIntro crumbs={[{ label: "Women's Hostels", href: "/womens-hostels" }]} title={["Women's hostels", "and girls' PG"]}>
        <p>{inWords(items.length).replace(/^./, (c) => c.toUpperCase())} girls-only hostels: {placeList}. Each has CCTV, round-the-clock security and a warden on site.</p>
      </PageIntro>
      <section className="wrap section pt-16 md:pt-24" aria-label="Women's Hostels">
        <PropertyRows items={items} inventory={inventory} />
      </section>
      <section className="section bg-paper-2" aria-labelledby="rates-title">
        <div className="wrap grid-12 gap-y-12">
          <Reveal className="col-span-12 lg:col-span-4">
            <h2 id="rates-title" className="text-head">
              What it costs
            </h2>
            <p className="mt-6 max-w-[38ch]">Monthly rent by room size across our girls&rsquo; hostels, from our hostel records. Ask us whether food is included for the room you like.</p>
          </Reveal>
          <Reveal className="col-span-12 lg:col-span-7 lg:col-start-6" delay={0.1}>
            <RentTable inventory={inventory} hostels={items} />
          </Reveal>
        </div>
      </section>
      <section className="wrap section" aria-labelledby="faq-title">
        <div className="grid-12 gap-y-8">
          <Reveal className="col-span-12 lg:col-span-4">
            <h2 id="faq-title" className="text-head">
              Good to know
            </h2>
          </Reveal>
          <Reveal className="col-span-12 lg:col-span-8" delay={0.1}>
            <Faq items={faqs.slice(0, 8)} />
          </Reveal>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
