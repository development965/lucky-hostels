import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and Conditions for the Lucky Hostels website.",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

const sections: [string, string][] = [
  ["About this website", "This website describes the hostels and paying-guest accommodation run by Lucky Hostels in Chennai and lets you enquire about a room or request a visit."],
  ["Prices and availability", "Rents shown are our published monthly rates and may change. The website does not show live availability. A bed is yours only after Lucky Hostels confirms it to you directly."],
  ["Enquiries and visits", "Sending an enquiry or a visit request is free and does not create a booking or any obligation on either side."],
  ["Deposit, joining and refunds", "The deposit, joining requirements, house rules and refund terms are explained to you by the hostel before you pay. Please ask for them in writing."],
  ["Photographs", "Room and building photographs are our own. Neighbourhood photographs are credited in the footer and show the area, not our property."],
];

export default function Page() {
  return (
    <>
      <PageIntro crumbs={[{ label: "Terms and Conditions", href: "/terms" }]} title={["Terms and Conditions"]}>
        <p>A plain-language summary for this website. It is a working draft: Lucky Hostels should have it reviewed and replaced with its final policy before launch.</p>
      </PageIntro>
      <section className="wrap section pt-14" aria-label="Terms and Conditions">
        <div className="flex max-w-[68ch] flex-col gap-10">
          {sections.map(([h, p]) => (
            <div key={h}>
              <h2 className="text-title">{h}</h2>
              <p className="mt-3">{p}</p>
            </div>
          ))}
          <p className="text-ink-soft">
            Questions? Write to <a className="link" href={`mailto:${site.email}`}>{site.email}</a> or call {site.phoneDisplay}.
          </p>
        </div>
      </section>
    </>
  );
}
