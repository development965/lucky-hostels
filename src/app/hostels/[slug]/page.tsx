import { ArrowUpRight, Check, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaRow } from "@/components/CtaRow";
import { Faq } from "@/components/Faq";
import { Gallery } from "@/components/Gallery";
import { JsonLd } from "@/components/JsonLd";
import { RoomList } from "@/components/RoomList";
import { Reveal, Stagger, StaggerItem, Unmask } from "@/components/Reveal";
import { VisitForm } from "@/components/VisitForm";
import { formatUpdated, freeBeds, highestRent, lowestRent, rentText, roomsOf, sharingLabel, type RoomType } from "@/lib/availability";
import { amenityLabels, faqs, fullAddress, genderLabel, getHostel, hostels, photos, roomPhotos, type Faq as FaqItem, type Hostel } from "@/lib/data/hostels";
import { getInventory } from "@/lib/services/availability";
import { inr, mapsDirections, mapsEmbed, mapsSearch, site } from "@/lib/site";

export function generateStaticParams() {
  return hostels.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: PageProps<"/hostels/[slug]">): Promise<Metadata> {
  const h = getHostel((await params).slug);
  if (!h) return {};
  return {
    title: h.seo.title,
    description: h.seo.description,
    alternates: { canonical: `/hostels/${h.slug}` },
    openGraph: { url: `/hostels/${h.slug}`, title: `${h.seo.title} | Lucky Hostels`, description: h.seo.description },
  };
}

function propertyFaqs(h: Hostel, rooms: RoomType[]): FaqItem[] {
  const who = h.gender === "men" ? "boys and men" : "women";
  return [
    { q: `Where exactly is the ${h.area} hostel?`, a: `${fullAddress(h)}. Use the map on this page for directions from your college or office.`, verified: true },
    { q: `Who can stay at the ${h.area} hostel?`, a: `This hostel is for ${who} only: students and working professionals.`, verified: true },
    ...(rooms.some((r) => r.rentFrom !== null)
      ? [
          {
            q: `How much is the rent at ${h.area}?`,
            a: `${rooms
              .filter((r) => r.rentFrom !== null)
              .map((r) => `${sharingLabel(r.sharing)}: ${rentText(r, inr)} a month`)
              .join("; ")}. Ask whether food is included for the room you want, and we will confirm the deposit before you pay anything.`,
            verified: true,
          },
        ]
      : []),
    ...(h.mealsPerDay
      ? [{ q: "How many meals are served?", a: `${h.mealsPerDay === 3 ? "Three" : h.mealsPerDay} homely meals a day, as listed on this hostel's notice.`, verified: true }]
      : []),
    ...(h.amenities.includes("ac")
      ? [{ q: "Are AC rooms available?", a: "Yes, this hostel has both AC and non-AC rooms. The AC rate is not on our rate card, so please ask for it.", verified: true }]
      : []),
    ...faqs.filter((f) => ["Can I visit the hostel before booking?", "Is there a security deposit?", "How can parents contact the hostel?"].includes(f.q)),
  ];
}

export default async function HostelPage({ params }: PageProps<"/hostels/[slug]">) {
  const { slug } = await params;
  const h = getHostel(slug);
  if (!h) notFound();
  const inventory = await getInventory();
  const rooms = roomsOf(inventory, h.slug);
  const free = freeBeds(rooms);
  const from = lowestRent(rooms);
  const to = highestRent(rooms);
  const gallery = [h.cover, ...roomPhotos.filter((p) => p.src !== h.cover.src)];
  const second = h.areaPhoto.src === h.cover.src ? photos.window : h.areaPhoto;
  const secondIsOurs = second.src === photos.exterior.src || second.src === photos.window.src;
  const listing = h.gender === "men" ? { label: "Boys' Hostels", href: "/boys-hostels" } : { label: "Women's Hostels", href: "/womens-hostels" };
  const landmarkKinds = [...new Set(h.landmarks.map((l) => l.kind))];
  const hero = h.cover;

  return (
    <>
      <header data-section="page_intro" className="wrap pt-32 md:pt-40">
        <Breadcrumbs items={[listing, { label: h.area, href: `/hostels/${h.slug}` }]} />
        <div className="mt-6 grid-12 items-end gap-y-8">
          <div className="col-span-12 lg:col-span-7">
            <h1 className="text-head md:text-[clamp(2.75rem,5.2vw,4.75rem)] md:leading-[1]">
              <span className="mask-line">
                <span>{h.category},</span>
              </span>
              <span className="mask-line">
                <span style={{ "--i": 1 } as React.CSSProperties}>{h.area}</span>
              </span>
            </h1>
            <p className="fade-up mt-6 max-w-[46ch] text-lead">
              For {genderLabel(h.gender).toLowerCase()} only. {h.intro}
            </p>
          </div>
          <div className="fade-up col-span-12 lg:col-span-4 lg:col-start-9" style={{ "--i": 2 } as React.CSSProperties}>
            <p className="font-display text-title tabular-nums">{from === null ? "Rent on request" : `From ${inr(from)} a month`}</p>
            <p className="mt-1 text-small text-ink-soft">
              {free === null
                ? "Call or WhatsApp to check free beds."
                : free === 0
                  ? "All beds are taken right now. Ask us about the next one to free up."
                  : `${free} ${free === 1 ? "bed" : "beds"} free, live from our hostel records (checked ${formatUpdated(inventory.updated) ?? "just now"}).`}
            </p>
            <div className="mt-5">
              <CtaRow area={h.area} slug={h.slug} />
            </div>
          </div>
        </div>
      </header>

      <Unmask className="wrap mt-12 md:mt-16">
        <div className="grid-12 items-end gap-y-4">
          <figure className="col-span-12 md:col-span-8">
            <div className="pic relative aspect-[16/10]">
              <Image src={hero.src} alt={hero.alt} fill preload sizes="(min-width: 768px) 62vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="caption">{hero.caption}</figcaption>
          </figure>
          <figure className="col-span-7 md:col-span-4">
            <div className="pic relative aspect-[4/5]">
              <Image
                src={second.src}
                alt={second.alt}
                fill
                sizes="(min-width: 768px) 30vw, 58vw"
                className="object-cover"
              />
            </div>
            <figcaption className="caption">{secondIsOurs ? second.caption : `In the neighbourhood: ${second.caption}`}</figcaption>
          </figure>
        </div>
      </Unmask>

      {/* Amenities, food and safety */}
      <section className="wrap section" aria-labelledby="amenities-title">
        <div className="grid-12 gap-y-12">
          <Reveal className="col-span-12 lg:col-span-4">
            <h2 id="amenities-title" className="text-head">
              What you get here
            </h2>
            <p className="mt-6 max-w-[38ch] text-ink-soft">
              {h.flyerAmenities.length
                ? "Taken from this hostel's own notice and from what every Lucky hostel provides."
                : "What every Lucky hostel provides. Ask us if you need something specific at this property."}
            </p>
          </Reveal>
          <Stagger className="col-span-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            <StaggerItem>
              <h3 className="text-title">Amenities</h3>
              <ul className="mt-5 flex flex-col gap-2.5">
                {h.amenities.map((a) => (
                  <li key={a} className="flex items-center gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-white">
                      <Check size={14} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {amenityLabels[a]}
                  </li>
                ))}
              </ul>
            </StaggerItem>
            <div className="flex flex-col gap-12">
              <StaggerItem>
                <h3 className="text-title">Food</h3>
                <p className="mt-4">
                  {h.mealsPerDay ? `${h.mealsPerDay === 3 ? "Three" : h.mealsPerDay} homely meals a day. ` : "Homely food, cooked fresh. "}
                  Ask us whether food is included in the rent for your room, and for this week&rsquo;s menu and meal timings.
                </p>
              </StaggerItem>
              <StaggerItem>
                <h3 className="text-title">Safety</h3>
                <p className="mt-4">
                  CCTV, 24/7 security and a dedicated warden on site. {h.gender === "women" ? "The building is for women only. " : ""}
                  Parents can reach us on {site.phoneDisplay}.{" "}
                  <Link href="/parents" className="link">
                    More for parents
                  </Link>
                </p>
              </StaggerItem>
            </div>
          </Stagger>
        </div>
      </section>

      {/* Rooms and rent */}
      <section className="section bg-paper-2" aria-labelledby="rent-title">
        <div className="wrap grid-12 gap-y-12">
          <Reveal className="col-span-12 lg:col-span-4">
            <h2 id="rent-title" className="text-head">
              Rooms and monthly rent
            </h2>
            <p className="mt-6 max-w-[38ch]">
              Every room size at this hostel, with its monthly rent and the beds free right now, taken from our hostel records. We confirm the rent, food and the deposit when you enquire.
              {h.amenities.includes("ac") ? " AC rooms are available here: ask for the AC rate." : ""}
            </p>
          </Reveal>
          <Reveal className="col-span-12 lg:col-span-7 lg:col-start-6" delay={0.1}>
            <RoomList hostel={h} rooms={rooms} />
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="wrap section" aria-labelledby="gallery-title">
        <Reveal className="mb-12 grid-12 items-end gap-y-4 md:mb-16">
          <h2 id="gallery-title" className="col-span-12 text-head md:col-span-6">
            Inside Lucky Hostels
          </h2>
          <p className="col-span-12 text-ink-soft md:col-span-4 md:col-start-9">
            Rooms from across our hostels. For photos of the exact room at {h.area}, message us.
          </p>
        </Reveal>
        <Gallery photos={gallery} layout="strip" />
      </section>

      {/* Location */}
      <section className="on-ink bg-ink text-white" aria-labelledby="location-title">
        <div className="wrap section grid-12 gap-y-12">
          <Stagger className="col-span-12 lg:col-span-5">
            <StaggerItem>
              <h2 id="location-title" className="text-head">
                Getting here, and around
              </h2>
            </StaggerItem>
            <StaggerItem>
              <address className="mt-7 flex gap-3 not-italic text-lead">
                <MapPin size={24} className="mt-1 shrink-0 text-sky" aria-hidden="true" />
                <span>
                  {h.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </span>
              </address>
            </StaggerItem>
            {!h.addressVerified && (
              <StaggerItem>
                <p className="mt-3 max-w-[40ch] text-small text-white/75">
                  Call or WhatsApp us for the exact address and directions to this hostel.
                </p>
              </StaggerItem>
            )}
            <StaggerItem>
              <a href={mapsSearch(h.mapQuery)} target="_blank" rel="noopener noreferrer" className="btn btn-accent mt-7">
                Open in Google Maps
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </StaggerItem>
            <StaggerItem>
              <h3 className="mt-12 text-title">Nearby places</h3>
              <p className="mt-2 max-w-[42ch] text-small text-white/75">Tap a place to see the real route and travel time from the hostel in Google Maps.</p>
              <dl className="mt-6 flex flex-col gap-5">
                {landmarkKinds.map((kind) => (
                  <div key={kind} className="grid gap-1 sm:grid-cols-[9rem_1fr]">
                    <dt className="text-small font-semibold text-sky">{kind}</dt>
                    <dd className="flex flex-col gap-1.5">
                      {h.landmarks
                        .filter((l) => l.kind === kind)
                        .map((l) => (
                          <a
                            key={l.name}
                            href={mapsDirections(h.mapQuery, `${l.name}, Chennai`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1.5 self-start underline-offset-4 hover:underline"
                          >
                            {l.name}
                            <ArrowUpRight size={15} aria-hidden="true" className="opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </a>
                        ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </StaggerItem>
          </Stagger>
          <Unmask className="col-span-12 lg:col-span-6 lg:col-start-7">
            <div className="pic h-[22rem] bg-ink-2 md:h-full md:min-h-[32rem]">
              <iframe
                title={`Map showing ${h.name}`}
                src={mapsEmbed(h.mapQuery)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </Unmask>
        </div>
      </section>

      {/* Visit + FAQ */}
      <section id="visit" className="wrap section scroll-mt-10" aria-labelledby="visit-title">
        <div className="grid-12 gap-y-12">
          <Reveal className="col-span-12 lg:col-span-4">
            <h2 id="visit-title" className="text-head">
              Come and see it
            </h2>
            <p className="mt-6 max-w-[36ch]">Pick a day and a time. We will call to confirm, show you the rooms and answer everything in person. Visiting does not commit you to booking.</p>
            <p className="mt-6 max-w-[36ch] text-small text-ink-soft">
              Prefer to ask a few questions first?{" "}
              <Link href="/contact" className="link">
                Send an enquiry
              </Link>
            </p>
          </Reveal>
          <Reveal className="col-span-12 rounded-panel bg-paper-2 p-5 md:p-9 lg:col-span-7 lg:col-start-6" delay={0.1}>
            <VisitForm hostel={h.slug} lockHostel />
          </Reveal>
        </div>
      </section>

      <section className="wrap section pt-0" aria-labelledby="pfaq-title">
        <div className="grid-12 gap-y-8">
          <Reveal className="col-span-12 lg:col-span-4">
            <h2 id="pfaq-title" className="text-head">
              About {h.area}
            </h2>
          </Reveal>
          <Reveal className="col-span-12 lg:col-span-8" delay={0.1}>
            <Faq items={propertyFaqs(h, rooms)} />
          </Reveal>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Hostel",
          "@id": `${site.url}/hostels/${h.slug}#hostel`,
          name: h.name,
          description: h.seo.description,
          url: `${site.url}/hostels/${h.slug}`,
          image: `${site.url}${h.cover.src}`,
          telephone: "+917825829272",
          email: site.email,
          ...(from !== null ? { priceRange: to !== null && to !== from ? `${inr(from)} to ${inr(to)} per month` : `${inr(from)} per month` } : {}),
          parentOrganization: { "@id": `${site.url}/#organization` },
          address: {
            "@type": "PostalAddress",
            streetAddress: h.addressLines.slice(0, -1).join(", "),
            addressLocality: "Chennai",
            addressRegion: "Tamil Nadu",
            ...(h.postalCode ? { postalCode: h.postalCode } : {}),
            addressCountry: "IN",
          },
          hasMap: mapsSearch(h.mapQuery),
          amenityFeature: h.amenities.map((a) => ({ "@type": "LocationFeatureSpecification", name: amenityLabels[a], value: true })),
        }}
      />
    </>
  );
}
