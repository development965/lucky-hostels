import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { PageIntro } from "@/components/PageIntro";
import { PropertyRows } from "@/components/PropertyRows";
import { Reveal } from "@/components/Reveal";
import { branches, hostels } from "@/lib/data/hostels";
import { mapsSearch } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hostel and PG Locations in Chennai",
  description: "Lucky Hostels addresses in Tambaram West, Velachery, Puzhuthivakkam and Ashok Nagar, Chennai, with maps and directions.",
  alternates: { canonical: "/locations" },
  openGraph: { url: "/locations", title: "Hostel and PG Locations in Chennai | Lucky Hostels" },
};

export default function LocationsPage() {
  return (
    <>
      <PageIntro crumbs={[{ label: "Locations", href: "/locations" }]} title={["Four addresses", "across Chennai"]}>
        <p>From Tambaram in the south to Ashok Nagar in the middle of the city, with a boys’ hostel and a girls’ hostel at each. Choose the branch closest to where you will spend your days.</p>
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
              {branches.map((h, i) => (
                <tr key={h.id} className={`flex flex-col gap-1 rounded-2xl px-4 py-5 md:table-row ${i % 2 === 0 ? "bg-paper-2" : ""}`}>
                  <th scope="row" className="font-display text-title font-normal md:rounded-l-2xl md:px-6 md:py-6">
                    <Link href={`/hostels?area=${h.id}`} className="hover:underline hover:underline-offset-4">
                      {h.area}
                    </Link>
                  </th>
                  <td className="text-ink-soft md:px-4">Boys&rsquo; and girls&rsquo; hostels</td>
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
        <PropertyRows items={hostels} />
      </section>
      <ClosingCta />
    </>
  );
}
