import type { Metadata } from "next";
import { ClosingCta } from "@/components/ClosingCta";
import { Faq } from "@/components/Faq";
import { PageIntro } from "@/components/PageIntro";
import { PropertyRows } from "@/components/PropertyRows";
import { RentTable } from "@/components/RentTable";
import { Reveal } from "@/components/Reveal";
import { faqs, hostels, inWords } from "@/lib/data/hostels";
import { getInventory } from "@/lib/services/availability";

const items = hostels.filter((h) => h.gender === "men");
const places = items.map((h) => h.area);
const placeList = `${places.slice(0, -1).join(", ")} and ${places.at(-1)}`;
const description = `Lucky boys' hostels and men's PG in ${placeList}, Chennai. Shared and single rooms with homely food, Wi-Fi and CCTV, with the rent and free beds for every room.`;

export const metadata: Metadata = {
  title: "Boys' Hostels and Men's PG in Chennai",
  description,
  alternates: { canonical: "/boys-hostels" },
  openGraph: { url: "/boys-hostels", title: "Boys' Hostels and Men's PG in Chennai | Lucky Hostels", description },
};

export default async function Page() {
  const inventory = await getInventory();
  return (
    <>
      <PageIntro crumbs={[{ label: "Boys' Hostels", href: "/boys-hostels" }]} title={["Boys' hostels", "and men's PG"]}>
        <p>{inWords(items.length).replace(/^./, (c) => c.toUpperCase())} hostels for boys and men: {placeList}. All of them suit students and working men alike.</p>
      </PageIntro>
      <section className="wrap section pt-16 md:pt-24" aria-label="Boys' Hostels">
        <PropertyRows items={items} inventory={inventory} />
      </section>
      <section className="section bg-paper-2" aria-labelledby="rates-title">
        <div className="wrap grid-12 gap-y-12">
          <Reveal className="col-span-12 lg:col-span-4">
            <h2 id="rates-title" className="text-head">
              What it costs
            </h2>
            <p className="mt-6 max-w-[38ch]">Monthly rent by room size across our boys&rsquo; hostels, from our hostel records. Tambaram also has AC rooms: ask us for the AC rate.</p>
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
