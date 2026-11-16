import type { Metadata } from "next";
import { ClosingCta } from "@/components/ClosingCta";
import { Faq } from "@/components/Faq";
import { PageIntro } from "@/components/PageIntro";
import { PropertyRows } from "@/components/PropertyRows";
import { RateCard } from "@/components/RateCard";
import { Reveal } from "@/components/Reveal";
import { faqs, hostels } from "@/lib/data/hostels";

export const metadata: Metadata = {
  title: "Women's Hostels and Girls' PG in Chennai",
  description: "Lucky girls' and women's hostels in Tambaram, Velachery, Puzhuthivakkam and Ashok Nagar. Girls-only shared rooms with homely food, Wi-Fi, CCTV and a warden, from ₹6,500 a month.",
  alternates: { canonical: "/womens-hostels" },
  openGraph: { url: "/womens-hostels", title: "Women's Hostels and Girls' PG in Chennai | Lucky Hostels", description: "Lucky girls' and women's hostels in Tambaram, Velachery, Puzhuthivakkam and Ashok Nagar. Girls-only shared rooms with homely food, Wi-Fi, CCTV and a warden, from ₹6,500 a month." },
};

export default function Page() {
  const items = hostels.filter((h) => h.gender === "women");
  return (
    <>
      <PageIntro crumbs={[{ label: "Women's Hostels", href: "/womens-hostels" }]} title={["Women's hostels", "and girls' PG"]}>
        <p>A girls-only hostel at each of our four branches: Tambaram, Velachery, Puzhuthivakkam and Ashok Nagar. Each has CCTV, round-the-clock security and a warden on site.</p>
      </PageIntro>
      <section className="wrap section pt-16 md:pt-24" aria-label="Women's Hostels">
        <PropertyRows items={items} />
      </section>
      <section className="section bg-paper-2" aria-labelledby="rates-title">
        <div className="wrap grid-12 gap-y-12">
          <Reveal className="col-span-12 lg:col-span-4">
            <h2 id="rates-title" className="text-head">
              What it costs
            </h2>
            <p className="mt-6 max-w-[38ch]">The same monthly rate card applies at all four branches, with food or without.</p>
          </Reveal>
          <Reveal className="col-span-12 lg:col-span-7 lg:col-start-6" delay={0.1}>
            <RateCard />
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
