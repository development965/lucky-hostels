import type { Metadata } from "next";
import { Suspense } from "react";
import { Finder, FinderFromUrl } from "@/components/Finder";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { fullAddress, hostels } from "@/lib/data/hostels";
import { getAvailability } from "@/lib/services/availability";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Find a Hostel or PG in Chennai",
  description:
    "Search Lucky Hostels by location, boys or girls, budget, sharing and food. Boys’ and girls’ hostels in Tambaram, Velachery, Puzhuthivakkam and Ashok Nagar, from ₹6,500 a month.",
  alternates: { canonical: "/hostels" },
  openGraph: { url: "/hostels", title: "Find a Hostel or PG in Chennai | Lucky Hostels" },
};

export default async function HostelsPage() {
  const availability = await getAvailability();
  return (
    <>
      <PageIntro crumbs={[{ label: "Find a Hostel", href: "/hostels" }]} title={["Find a hostel", "that fits"]}>
        <p>Boys’ and girls’ hostels at four Chennai branches. Filter by who it is for, where, sharing, food and budget, see which rooms have beds free, and compare up to three side by side.</p>
      </PageIntro>
      <section className="wrap section pt-14 md:pt-20" aria-label="Search results">
        {/* The fallback is the full, unfiltered list, so every property is in the server-rendered HTML. */}
        <Suspense fallback={<Finder availability={availability} />}>
          <FinderFromUrl availability={availability} />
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
