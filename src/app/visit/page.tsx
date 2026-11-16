import type { Metadata } from "next";
import { Suspense } from "react";
import { PageIntro } from "@/components/PageIntro";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { VisitForm, VisitFormFromUrl } from "@/components/VisitForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Hostel Visit",
  description: "Schedule a visit to a Lucky Hostels property in Tambaram, Velachery, Puzhuthivakkam or Ashok Nagar. Pick a date and time and we will call to confirm.",
  alternates: { canonical: "/visit" },
  openGraph: { url: "/visit", title: "Book a Hostel Visit | Lucky Hostels" },
};

const steps = [
  ["You pick a day", "Choose the property, a date and a rough time."],
  ["We call to confirm", `Someone from our team rings you to fix the exact time. You can also call us on ${site.phoneDisplay}.`],
  ["You look around", "See the rooms, the bathrooms and the dining area, meet the warden and ask anything. Visiting does not commit you to booking."],
];

export default function VisitPage() {
  return (
    <>
      <PageIntro crumbs={[{ label: "Book a Visit", href: "/visit" }]} title={["See it before", "you decide"]}>
        <p>Photos only tell you so much. Come and stand in the room, and bring your parents if you like.</p>
      </PageIntro>
      <section className="wrap section pt-14 md:pt-20" aria-labelledby="visit-form-title">
        <div className="grid-12 gap-y-12">
          <Reveal className="col-span-12 rounded-panel bg-paper-2 p-5 md:p-9 lg:col-span-7">
            <h2 id="visit-form-title" className="mb-7 text-title">
              Schedule your visit
            </h2>
            <Suspense fallback={<VisitForm />}>
              <VisitFormFromUrl />
            </Suspense>
          </Reveal>
          <Stagger className="col-span-12 lg:col-span-4 lg:col-start-9">
            <StaggerItem>
              <h2 className="text-title">How it works</h2>
            </StaggerItem>
            <ol className="mt-7 flex flex-col gap-8">
              {steps.map(([h, p]) => (
                <StaggerItem key={h}>
                  <li>
                    <h3 className="font-sans text-[1.125rem] font-semibold">{h}</h3>
                    <p className="mt-1 text-ink-soft">{p}</p>
                  </li>
                </StaggerItem>
              ))}
            </ol>
          </Stagger>
        </div>
      </section>
    </>
  );
}
