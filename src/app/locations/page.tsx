import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { PageIntro } from "@/components/PageIntro";
import { PropertyRows } from "@/components/PropertyRows";
import { Reveal } from "@/components/Reveal";
import { genderLabel, hostels, inWords } from "@/lib/data/hostels";
import { getInventory } from "@/lib/services/availability";
import { mapsSearch } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hostel and PG Locations in Chennai",
  description: "Where the eight Lucky Hostels are: Tambaram, Tambaram Sanatorium, MEPZ, Jafferkhanpet, Puzhuthivakkam, Velachery, Velachery Phase II and Ashok Nagar, Chennai, with maps and directions.",
  alternates: { canonical: "/locations" },
  openGraph: { url: "/locations", title: "Hostel and PG Locations in Chennai | Lucky Hostels" },
};

export default async function LocationsPage() {
  const inventory = await getInventory();
  return (
    <>
      <PageIntro crumbs={[{ label: "Locations", href: "/locations" }]} title={[`${inWords(hostels.length).replace(/^./, (c) => c.toUpperCase())} hostels`, "across Chennai"]}>
        <p>From Tambaram in the south to Ashok Nagar in the middle of the city. Choose the hostel closest to where you will spend your days.</p>
      </PageIntro>
      <section className="wrap pt-14 md:pt-20" aria-label="All addresses">
        <Reveal>
          <table className="w-full text-left">
            <caption className="sr-only">Lucky Hostels addresses</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Area</th>
                <th scope="col">For</th>
                <th scope="col">Address</th>
                <th scope="col">Map</th>
              </tr>
            </thead>
            <tbody>
              {hostels.map((h, i) => (
                <tr key={h.slug} className={`flex flex-col gap-1 rounded-2xl px-4 py-5 md:table-row ${i % 2 === 0 ? "bg-paper-2" : ""}`}>
                  <th scope="row" className="font-display text-title font-normal md:rounded-l-2xl md:px-6 md:py-6">
                    <Link href={`/hostels/${h.slug}`} className="hover:underline hover:underline-offset-4">
                      {h.area}
                    </Link>
                  </th>
                  <td className="text-ink-soft md:px-4">{genderLabel(h.gender)}</td>
                  <td className="md:px-4">{h.addressLines.join(", ")}</td>
                  <td className="md:rounded-r-2xl md:px-6 md:text-right">
                    <a href={mapsSearch(h.mapQuery)} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 text-small">
                      Directions
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>
      <section className="wrap section" aria-label="Hostels by location">
        <PropertyRows items={hostels} inventory={inventory} />
      </section>
      <ClosingCta />
    </>
  );
}
