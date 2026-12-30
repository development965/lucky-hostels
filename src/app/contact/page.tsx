import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryWizard } from "@/components/EnquiryWizard";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { genderLabel, hostels } from "@/lib/data/hostels";
import { getInventory } from "@/lib/services/availability";
import { mapsSearch, site, waLink, waMessages } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact and Enquiry",
  description: "Call or WhatsApp Lucky Hostels on +91 78258 29272, email luckyhostelschennai@gmail.com, or send a quick enquiry for a room in Chennai. No account needed.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact Lucky Hostels" },
};

export default async function ContactPage() {
  const inventory = await getInventory();
  return (
    <>
      <PageIntro crumbs={[{ label: "Contact", href: "/contact" }]} title={["Tell us what", "you need"]}>
        <p>Five short steps, under a minute, no account. Or skip the form and call: a person answers.</p>
      </PageIntro>

      <section className="wrap section pt-14 md:pt-20" aria-labelledby="enquiry-title">
        <div className="grid-12 gap-y-12">
          <Reveal className="col-span-12 lg:col-span-7">
            <h2 id="enquiry-title" className="sr-only">
              Send an enquiry
            </h2>
            <EnquiryWizard inventory={inventory} />
          </Reveal>
          <Stagger className="col-span-12 flex flex-col gap-8 lg:col-span-4 lg:col-start-9">
            <StaggerItem>
              <h2 className="text-title">Or reach us now</h2>
            </StaggerItem>
            <StaggerItem>
              <a href={site.phoneHref} className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-white">
                  <Phone size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-small text-ink-soft">Call</span>
                  <span className="font-display text-[1.375rem]">{site.phoneDisplay}</span>
                </span>
              </a>
            </StaggerItem>
            <StaggerItem>
              <a href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-wa text-white">
                  <MessageCircle size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-small text-ink-soft">WhatsApp</span>
                  <span className="font-display text-[1.375rem]">Start a chat</span>
                </span>
              </a>
            </StaggerItem>
            <StaggerItem>
              <a href={`mailto:${site.email}`} className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-paper-2">
                  <Mail size={20} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-small text-ink-soft">Email</span>
                  <span className="block break-all font-semibold">{site.email}</span>
                </span>
              </a>
            </StaggerItem>
            <StaggerItem>
              <p className="text-ink-soft">
                Want to see a room first?{" "}
                <Link href="/visit" className="link text-ink">
                  Book a visit
                </Link>
              </p>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <section className="section bg-paper-2" aria-labelledby="addresses-title">
        <div className="wrap">
          <Reveal>
            <h2 id="addresses-title" className="text-head">
              Where to find us
            </h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {hostels.map((h) => (
              <StaggerItem key={h.slug}>
                <h3 className="text-title">
                  <Link href={`/hostels/${h.slug}`} className="hover:underline hover:underline-offset-4">
                    {h.area}
                  </Link>
                </h3>
                <p className="mt-1 text-small font-semibold text-ink-soft">{genderLabel(h.gender)}</p>
                <address className="mt-3 not-italic">
                  {h.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <a href={mapsSearch(h.mapQuery)} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-flex items-center gap-1 text-small">
                  Directions
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${site.url}/contact`,
          mainEntity: { "@id": `${site.url}/#organization` },
        }}
      />
    </>
  );
}
