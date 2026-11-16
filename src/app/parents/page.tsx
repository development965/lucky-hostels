import { Mail, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { Faq } from "@/components/Faq";
import { PageIntro } from "@/components/PageIntro";
import { Reveal, Stagger, StaggerItem, Unmask } from "@/components/Reveal";
import { faqs, hostels, photos } from "@/lib/data/hostels";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "For Parents: Safety, Food and Contact",
  description: "What parents ask about Lucky Hostels: CCTV, wardens, round-the-clock security, separate girls' hostels, food and how to reach the hostel directly.",
  alternates: { canonical: "/parents" },
  openGraph: { url: "/parents", title: "For Parents | Lucky Hostels" },
};

const points = [
  { h: "Who is in charge?", p: "Every hostel has a dedicated warden on site, the first person to speak to for anything day to day." },
  { h: "Is the building secure?", p: "Our hostels have CCTV surveillance and 24/7 security. Boys and girls stay in separate hostels at every branch." },
  { h: "What will they eat?", p: "Homely, hygienic food made fresh. The boys' hostels at Tambaram and Velachery list three meals a day on their notices. Ask us for the current menu and timings." },
  { h: "Is it clean?", p: "Rooms are furnished and kept tidy; the Tambaram boys' hostel has full-time housekeeping. Come and look at the rooms and bathrooms yourself before deciding." },
  { h: "Can we visit?", p: "Yes, and we would like you to. Book a visit for a day that suits you and see the room, meet the warden and ask anything." },
  { h: "What does it cost, exactly?", p: "The monthly rents are printed on this website. The deposit and any other charge will be told to you before you pay anything." },
];

export default function ParentsPage() {
  const women = hostels.filter((h) => h.gender === "women");
  return (
    <>
      <PageIntro crumbs={[{ label: "For Parents", href: "/parents" }]} title={["For parents,", "plainly"]}>
        <p>Sending a son or daughter to another city is not a small thing. Here is what you would ask us on the phone, answered without sales talk.</p>
      </PageIntro>

      <section className="wrap section pt-14 md:pt-20" aria-labelledby="answers-title">
        <h2 id="answers-title" className="sr-only">
          What parents ask
        </h2>
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Unmask>
                <div className="pic relative mx-auto aspect-[395/548] max-w-xs lg:mx-0">
                  <Image src={photos.exterior.src} alt={photos.exterior.alt} fill preload sizes="320px" className="object-cover" />
                </div>
              </Unmask>
              <p className="caption">{photos.exterior.caption} Our women&rsquo;s hostel.</p>
            </div>
          </div>
          <Stagger className="col-span-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {points.map((x) => (
              <StaggerItem key={x.h}>
                <h3 className="text-title">{x.h}</h3>
                <p className="mt-3">{x.p}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="on-ink bg-ink text-white" aria-labelledby="reach-title">
        <div className="wrap section grid-12 gap-y-10">
          <Reveal className="col-span-12 lg:col-span-5">
            <h2 id="reach-title" className="text-head">
              Reach us directly
            </h2>
            <p className="mt-6 max-w-[40ch] text-white/85">One number for residents and families, answered by the people who run the hostels. Use it for anything, including emergencies.</p>
          </Reveal>
          <Reveal className="col-span-12 flex flex-col gap-3 lg:col-span-6 lg:col-start-7" delay={0.1}>
            <a href={site.phoneHref} className="group flex items-center gap-4 rounded-2xl bg-white/10 p-5 transition-colors hover:bg-white/15">
              <Phone size={22} className="text-sky" aria-hidden="true" />
              <span>
                <span className="block text-small text-white/75">Call</span>
                <span className="font-display text-title">{site.phoneDisplay}</span>
              </span>
            </a>
            <a href={waLink("Hi Lucky Hostels, I am a parent and would like to know more about your hostel.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl bg-white/10 p-5 transition-colors hover:bg-white/15">
              <MessageCircle size={22} className="text-sky" aria-hidden="true" />
              <span>
                <span className="block text-small text-white/75">WhatsApp</span>
                <span className="font-display text-title">Message the team</span>
              </span>
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-4 rounded-2xl bg-white/10 p-5 transition-colors hover:bg-white/15">
              <Mail size={22} className="text-sky" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-small text-white/75">Email</span>
                <span className="block break-all text-lead">{site.email}</span>
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="women-title">
        <div className="grid-12 gap-y-10">
          <Reveal className="col-span-12 lg:col-span-4">
            <h2 id="women-title" className="text-head">
              Our women&rsquo;s hostels
            </h2>
          </Reveal>
          <Stagger className="col-span-12 grid gap-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {women.map((h) => (
              <StaggerItem key={h.slug} className="rounded-panel bg-paper-2 p-7">
                <h3 className="text-title">{h.area}</h3>
                <p className="mt-3">{h.addressLines.join(", ")}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={`/hostels/${h.slug}`} className="btn btn-ink btn-sm">
                    See the hostel
                  </Link>
                  <Link href={`/visit?hostel=${h.slug}`} className="btn btn-quiet btn-sm bg-white">
                    Book a visit
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <div className="mt-20 grid-12 gap-y-8">
          <Reveal className="col-span-12 lg:col-span-4">
            <h2 className="text-head">More answers</h2>
          </Reveal>
          <Reveal className="col-span-12 lg:col-span-8" delay={0.1}>
            <Faq items={faqs.filter((f) => /parents|deposit|visit|food|refund|documents/i.test(f.q))} />
          </Reveal>
        </div>
      </section>
      <ClosingCta title="Would you rather talk it through?">Call us, or book a visit and come with your son or daughter. We will show you everything.</ClosingCta>
    </>
  );
}
