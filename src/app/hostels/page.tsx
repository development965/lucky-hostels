import type { Metadata } from "next";
import { Suspense } from "react";
import { Finder, FinderFromUrl } from "@/components/Finder";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { fullAddress, hostels } from "@/lib/data/hostels";
import { getInventory } from "@/lib/services/availability";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Find a Hostel or PG in Chennai",
  description:
    "Search Lucky Hostels by location, boys or girls, budget and room size, with live free beds. Eight boys’ and girls’ hostels in Tambaram, Velachery, Puzhuthivakkam, Ashok Nagar and Jafferkhanpet.",
  alternates: { canonical: "/hostels" },
  openGraph: { url: "/hostels", title: "Find a Hostel or PG in Chennai | Lucky Hostels" },
};

export default async function HostelsPage() {
  const inventory = await getInventory();
  return (
    <>
      <PageIntro crumbs={[{ label: "Find a Hostel", href: "/hostels" }]} title={["Find a hostel", "that fits"]}>
        <p>Eight boys’ and girls’ hostels across Chennai. Filter by who it is for, where, room size and budget, see which rooms have beds free right now, and compare up to three side by side.</p>
      </PageIntro>
      <section className="wrap section pt-14 md:pt-20" aria-label="Search results">
        {/* The fallback is the full, unfiltered list, so every property is in the server-rendered HTML. */}
        <Suspense fallback={<Finder inventory={inventory} />}>
          <FinderFromUrl inventory={inventory} />
        </Suspense>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: hostels.map((h, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${site.url}/hostels/${h.slug}`,
            name: h.name,
            description: fullAddress(h),
          })),
        }}
      />
    </>
  );
}
