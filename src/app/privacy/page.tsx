import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for the Lucky Hostels website.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

const sections: [string, string][] = [
  ["What we collect", "When you send an enquiry or request a visit we collect your name, mobile number, the property and room you are interested in, and any message you write. We do not ask you to create an account."],
  ["Why we collect it", "Only to reply to your enquiry, confirm a visit and help you find a room. We do not sell your details or use them for unrelated marketing."],
  ["WhatsApp and phone", "If you contact us on WhatsApp or by phone, your number and messages are handled by those services under their own terms."],
  ["Maps", "Property pages show a Google map. Google may set cookies and collect usage data when the map loads."],
  ["Analytics", "We use Google Analytics to count visits and see which pages are read. Google sets cookies and collects usage data such as pages viewed, device type and approximate location."],
  ["Keeping and deleting", "Ask us at any time to correct or delete the details you have sent, using the contact details below."],
];

export default function Page() {
  return (
    <>
      <PageIntro crumbs={[{ label: "Privacy Policy", href: "/privacy" }]} title={["Privacy Policy"]}>
        <p>A plain-language summary for this website. It is a working draft: Lucky Hostels should have it reviewed and replaced with its final policy before launch.</p>
      </PageIntro>
      <section className="wrap section pt-14" aria-label="Privacy Policy">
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
