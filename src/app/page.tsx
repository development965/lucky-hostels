import { ArrowRight, BedDouble, Cctv, MessageCircle, Phone, Quote, ShieldCheck, UserRoundCheck, UtensilsCrossed, WashingMachine, Wifi, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AvailabilityBoard } from "@/components/AvailabilityBoard";
import { Counter } from "@/components/Counter";
import { Faq } from "@/components/Faq";
import { Gallery } from "@/components/Gallery";
import { HeroSearch } from "@/components/HeroSearch";
import { HostelCards } from "@/components/HostelCards";
import { JsonLd } from "@/components/JsonLd";
import { RentTable } from "@/components/RentTable";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { allRooms, freeBeds, lowestRent, sharingRange } from "@/lib/availability";
import { areas, areaSummary, faqs, hostels, inWords, photos, roomPhotos, testimonials } from "@/lib/data/hostels";
import { getInventory } from "@/lib/services/availability";
import { inr, site, waLink, waMessages } from "@/lib/site";

const amenities = [
  { icon: Wifi, label: "Wi-Fi, round the clock" },
  { icon: UtensilsCrossed, label: "Homely food" },
  { icon: Cctv, label: "CCTV surveillance" },
  { icon: ShieldCheck, label: "24/7 security" },
  { icon: UserRoundCheck, label: "Warden on site" },
  { icon: Zap, label: "Power backup" },
  { icon: WashingMachine, label: "Laundry" },
  { icon: BedDouble, label: "Furnished rooms" },
];

const featuresFor = (from: number | null, range: string | null) => [
  {
    word: "Affordable",
    tint: "bg-[#e3f3fd]",
    photo: photos.lockers,
    title: "Easy on the pocket",
    body: `${from === null ? "Every rent" : `A bed starts at ${inr(from)} a month, and every rent`} is on this site, room by room, so you know the number before you call.`,
    points: [range ? `${range} rooms` : "Shared and single rooms", "Monthly rent", "Free beds shown live"],
    cta: { href: "#pricing", label: "See rents by room" },
  },
  {
    word: "Homely",
    tint: "bg-[#fff3d6]",
    photo: photos.corner,
    title: "Food that tastes like home",
    body: "Fresh, hygienic meals cooked with care. Ask us whether food is in the rent for the room you like, and for this week's menu.",
    points: ["Homely, hygienic meals", "Three meals a day at Tambaram", "Ask us for this week's menu"],
    cta: { href: "/contact", label: "Ask about food" },
  },
  {
    word: "Safe",
    tint: "bg-[#e3f6ec]",
    photo: photos.exterior,
    title: "Safe, for you and your parents",
    body: "CCTV, round-the-clock security and a dedicated warden at each hostel. Boys and girls stay in separate hostels.",
    points: ["Separate boys' and girls' hostels", "Warden on site", "One number for families"],
    cta: { href: "/parents", label: "For parents" },
  },
];

export default async function Home() {
  const inventory = await getInventory();
  const rooms = allRooms(inventory);
  const from = lowestRent(rooms);
  const free = inventory.live ? freeBeds(rooms) : null;
  const features = featuresFor(from, sharingRange(rooms));

  return (
    <>
      {/* 1. Hero */}
      <section data-section="hero" className="on-ink relative isolate overflow-hidden text-white">
        <Image src={photos.window.src} alt={photos.window.alt} fill preload sizes="100vw" className="slow-zoom -z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(7_28_42/0.92),rgb(7_28_42/0.72)_50%,rgb(7_28_42/0.5))]" aria-hidden="true" />
        <div className="wrap grid gap-10 pb-36 pt-32 md:pb-44 md:pt-44 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="fade-up inline-flex rounded-full bg-white/15 px-4 py-1.5 text-small font-semibold" style={{ "--i": -2 } as React.CSSProperties}>
              {hostels.length} boys&rsquo; and girls&rsquo; hostels across Chennai
            </p>
            <h1 className="mt-5 text-[7.6vw] font-bold leading-[1.08] tracking-[-0.025em] sm:text-display">
              <span className="mask-line">
                <span style={{ "--i": 0 } as React.CSSProperties}>Your space.</span>
              </span>
              <span className="mask-line">
                <span style={{ "--i": 1 } as React.CSSProperties}>Your comfort.</span>
              </span>
              <span className="mask-line text-sky">
                <span style={{ "--i": 2 } as React.CSSProperties}>Your Chennai story.</span>
              </span>
            </h1>
            <p className="fade-up mt-6 max-w-[46ch] text-lead text-white/90" style={{ "--i": 2 } as React.CSSProperties}>
              Whether you are moving to Chennai for work, college or a fresh start, find a comfortable place that feels a little more like home.
            </p>
            <div className="fade-up mt-8 flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}>
              <Link href="/hostels" className="btn btn-accent">
                Explore hostels
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href={site.phoneHref} className="btn btn-on-ink">
                <Phone size={18} aria-hidden="true" />
                Talk to our team
              </a>
            </div>
          </div>
          <dl className="fade-up grid grid-cols-4 gap-2 rounded-panel bg-ink/55 p-4 text-center lg:grid-cols-1 lg:gap-5 lg:px-7 lg:py-8" style={{ "--i": 4 } as React.CSSProperties}>
            {[
              [String(hostels.length), "Hostels in Chennai"],
              [String(areas.length), "Neighbourhoods"],
              [from === null ? "Ask us" : inr(from), "Starting rent a month"],
              free === null ? ["24/7", "Security"] : [String(free), "Beds free right now"],
            ].map(([n, l]) => (
              <div key={l}>
                <dd className="font-display text-[clamp(1.125rem,1rem+1vw,1.75rem)] font-semibold tabular-nums">{n}</dd>
                <dt className="mt-0.5 text-[0.8125rem] leading-tight text-white/80">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Search bar overlapping the hero */}
      <div className="wrap relative z-10 -mt-24 md:-mt-16">
        <div className="fade-up mx-auto max-w-5xl" style={{ "--i": 5 } as React.CSSProperties}>
          <HeroSearch inventory={inventory} />
        </div>
      </div>

      {/* 2. Branches */}
      <section className="wrap pt-16 md:pt-20" aria-labelledby="branches-title">
        <h2 id="branches-title" className="sr-only">
          Our neighbourhoods
        </h2>
        <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
          {areas.map((a) => (
            <StaggerItem key={a.id}>
              <Link href={`/hostels?area=${a.id}`} className="card card-hover group flex items-center gap-3 p-3 pr-4">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl sm:h-16 sm:w-16">
                  <Image src={a.photo.src} alt="" fill sizes="64px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-display font-semibold sm:text-[1.0625rem]">{a.name}</span>
                  <span className="block text-[0.8125rem] leading-snug text-ink-soft">{areaSummary(a.id)}</span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* 3. Hostels */}
      <section id="hostels" className="section wrap scroll-mt-10" aria-labelledby="hostels-title">
        <Stagger className="mx-auto mb-10 max-w-2xl text-center">
          <StaggerItem>
            <span className="pill">Our hostels</span>
          </StaggerItem>
          <StaggerItem>
            <h2 id="hostels-title" className="mt-4 text-head">
              Homes across Chennai
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-4 text-ink-soft">
              {inWords(hostels.filter((h) => h.gender === "men").length).replace(/^./, (c) => c.toUpperCase())} boys&rsquo; hostels and {inWords(hostels.filter((h) => h.gender === "women").length)} girls&rsquo; hostels. Pick yours to see its rooms, rent and free beds.
            </p>
          </StaggerItem>
        </Stagger>
        <HostelCards inventory={inventory} />
        <div className="mt-10 text-center">
          <Link href="/hostels" className="link inline-flex items-center gap-1.5">
            Search and compare all rooms
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 4. Availability */}
      <section id="availability" className="section scroll-mt-10 bg-paper-2" aria-labelledby="availability-title">
        <div className="wrap">
          <Stagger className="mx-auto mb-8 max-w-2xl text-center">
            <StaggerItem>
              <span className="pill">
                <span className="h-2 w-2 rounded-full bg-ok" aria-hidden="true" />
                Room availability
              </span>
            </StaggerItem>
            <StaggerItem>
              <h2 id="availability-title" className="mt-4 text-head">
                See which rooms are free
              </h2>
            </StaggerItem>
          </Stagger>
          <Reveal>
            <AvailabilityBoard inventory={inventory} />
          </Reveal>
        </div>
      </section>

      {/* 5. Amenities */}
      <section className="section wrap" aria-labelledby="amenities-title">
        <Stagger className="mx-auto mb-12 max-w-2xl text-center">
          <StaggerItem>
            <span className="pill">Amenities</span>
          </StaggerItem>
          <StaggerItem>
            <h2 id="amenities-title" className="mt-4 text-head">
              Everything you need, already included
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-4 text-ink-soft">At every Lucky hostel. Tambaram adds AC rooms, housekeeping, geysers and purified water.</p>
          </StaggerItem>
        </Stagger>
        <Stagger className="mx-auto grid max-w-5xl grid-cols-2 overflow-hidden rounded-panel md:grid-cols-4">
          {amenities.map((a, i) => {
            const tinted = (Math.floor(i / 4) + i) % 2 === 0;
            return (
              <StaggerItem key={a.label} className={`group flex flex-col items-center gap-4 px-4 py-9 text-center md:py-11 ${tinted ? "bg-paper-2" : "bg-white"}`}>
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-accent shadow-[0_8px_20px_-10px_rgb(11_42_60/0.4)] transition-transform duration-500 ease-out-strong group-hover:-translate-y-1.5">
                  <a.icon size={26} aria-hidden="true" />
                </span>
                <span className="font-semibold">{a.label}</span>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

      {/* 6. Why Lucky */}
      <section className="wrap pb-[clamp(5rem,11vw,11rem)]" aria-labelledby="why-title">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="pill">Why Lucky Hostels</span>
          <h2 id="why-title" className="mt-4 text-head">
            More than a bed in a room
          </h2>
        </Reveal>
        <div className="flex flex-col gap-10 md:gap-16">
          {features.map((f, i) => (
            <div key={f.word} className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
              <Reveal className={i % 2 ? "md:order-2" : ""}>
                <div className={`relative overflow-hidden rounded-panel ${f.tint} p-6 pb-0 md:p-9 md:pb-0`}>
                  <p className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold uppercase leading-none tracking-tight text-ink/15" aria-hidden="true">
                    {f.word}
                  </p>
                  <div className="relative -mt-3 aspect-[16/10] overflow-hidden rounded-t-[18px] md:-mt-5">
                    <Image src={f.photo.src} alt={f.photo.alt} fill sizes="(min-width: 768px) 44vw, 92vw" className="object-cover" />
                  </div>
                </div>
              </Reveal>
              <Stagger>
                <StaggerItem>
                  <h3 className="text-[clamp(1.5rem,1.2rem+1.3vw,2.25rem)] leading-tight">{f.title}</h3>
                </StaggerItem>
                <StaggerItem>
                  <p className="mt-4 max-w-[46ch] text-ink-soft">{f.body}</p>
                </StaggerItem>
                <StaggerItem>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {f.points.map((p) => (
                      <li key={p} className="rounded-full bg-paper-2 px-4 py-2 text-small font-semibold">
                        {p}
                      </li>
                    ))}
                  </ul>
                </StaggerItem>
                <StaggerItem>
                  <Link href={f.cta.href} className="link mt-7 inline-flex items-center gap-1.5">
                    {f.cta.label}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </StaggerItem>
              </Stagger>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Numbers */}
      <section className="on-ink bg-ink text-white" aria-labelledby="numbers-title">
        <div className="wrap py-16 text-center md:py-24">
          <Reveal>
            <h2 id="numbers-title" className="text-head">
              One Lucky family, <span className="text-sky">{inWords(areas.length)} neighbourhoods</span>
            </h2>
          </Reveal>
          <Stagger className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-y-10 md:mt-14 md:grid-cols-4">
            <StaggerItem>
              <p className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-none text-sky">
                <Counter value={hostels.length} />
              </p>
              <p className="mt-2 text-white/80">Hostels in Chennai</p>
            </StaggerItem>
            <StaggerItem>
              <p className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-none text-sky">
                <Counter value={areas.length} />
              </p>
              <p className="mt-2 text-white/80">Neighbourhoods</p>
            </StaggerItem>
            <StaggerItem>
              <p className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-none text-sky">
                {from === null ? "Ask" : <Counter value={from} prefix="₹" />}
              </p>
              <p className="mt-2 text-white/80">Starting rent a month</p>
            </StaggerItem>
            <StaggerItem>
              <p className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-none text-sky">24/7</p>
              <p className="mt-2 text-white/80">Security and Wi-Fi</p>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* 8. Pricing */}
      <section id="pricing" className="section wrap scroll-mt-10" aria-labelledby="pricing-title">
        <Stagger className="mx-auto mb-12 max-w-2xl text-center">
          <StaggerItem>
            <span className="pill">Transparent pricing</span>
          </StaggerItem>
          <StaggerItem>
            <h2 id="pricing-title" className="mt-4 text-head">
              Rent, in plain numbers
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-4 text-ink-soft">Monthly rent by room size, from our hostel records. It covers your bed in a furnished room and the hostel&rsquo;s amenities: Wi-Fi, power backup, security and laundry.</p>
          </StaggerItem>
        </Stagger>
        <Reveal className="card mx-auto max-w-4xl p-6 md:p-10">
          <RentTable inventory={inventory} hostels={hostels} />
        </Reveal>
        <p className="mx-auto mt-6 max-w-2xl text-center text-small text-ink-soft">
          Rents vary a little between hostels and rooms. We confirm the exact rent, whether food is included and the deposit before you pay anything.
        </p>
      </section>

      {/* 9. Rooms */}
      <section id="rooms" className="section bg-paper-2" aria-labelledby="rooms-title">
        <div className="wrap">
          <Stagger className="mx-auto mb-12 max-w-2xl text-center">
            <StaggerItem>
              <span className="pill">Inside the rooms</span>
            </StaggerItem>
            <StaggerItem>
              <h2 id="rooms-title" className="mt-4 text-head">
                See the rooms before you visit
              </h2>
            </StaggerItem>
            <StaggerItem>
              <p className="mt-4 text-ink-soft">Our own photographs of Lucky Hostels rooms, not stock pictures. Tap any of them to look closer.</p>
            </StaggerItem>
          </Stagger>
          <Gallery photos={roomPhotos} layout="strip" />
          <div className="mt-8 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center">
            <p className="text-ink-soft">Want the bathrooms, dining area or the exact room that is free?</p>
            <a className="btn btn-wa btn-sm" href={waLink(waMessages.photos)} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={16} aria-hidden="true" />
              Ask for photos
            </a>
          </div>
        </div>
      </section>

      {/* 10. Testimonials */}
      <section id="testimonials" className="section wrap" aria-labelledby="testimonials-title">
        <Stagger className="mx-auto mb-12 max-w-2xl text-center">
          <StaggerItem>
            <span className="pill">In their words</span>
          </StaggerItem>
          <StaggerItem>
            <h2 id="testimonials-title" className="mt-4 text-head">
              Life at Lucky, from residents
            </h2>
          </StaggerItem>
        </Stagger>
        <Stagger className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem key={t.name} className="h-full">
              <figure className="card card-hover flex h-full flex-col p-7">
                <Quote size={30} className="text-sun" fill="currentColor" aria-hidden="true" />
                <blockquote className="mt-4 flex-1 text-[1.125rem] leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-accent font-display font-semibold text-white" aria-hidden="true">
                    {t.name[0]}
                  </span>
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-small text-ink-soft">Lucky Hostels resident</span>
                  </span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* 11. FAQ */}
      <section id="faq" className="section bg-paper-2" aria-labelledby="faq-title">
        <div className="wrap">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <span className="pill">FAQ</span>
            <h2 id="faq-title" className="mt-4 text-head">
              Questions people ask first
            </h2>
          </Reveal>
          <Reveal className="card mx-auto max-w-3xl p-2 md:p-4">
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      {/* 12. Final CTA */}
      <section data-section="closing_cta" className="on-ink relative isolate overflow-hidden text-white" aria-labelledby="cta-title">
        <Image src={photos.corner.src} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-ink/85" aria-hidden="true" />
        <div className="wrap py-20 text-center md:py-28">
          <Reveal>
            <span className="inline-flex rounded-full bg-white/15 px-4 py-1.5 text-small font-semibold">Your new home awaits</span>
            <h2 id="cta-title" className="mx-auto mt-5 max-w-[20ch] text-head md:text-[clamp(2.25rem,4vw,3.5rem)]">
              Your new beginning starts with the right stay
            </h2>
            <p className="mx-auto mt-5 max-w-[44ch] text-lead text-white/85">Tell us where you want to stay. We will help you find a comfortable space in Chennai.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/hostels" className="btn btn-accent">
                Find your hostel
              </Link>
              <Link href="/contact" className="btn btn-on-ink">
                Contact our team
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${site.url}/#website`,
          url: site.url,
          name: site.name,
          publisher: { "@id": `${site.url}/#organization` },
          inLanguage: "en-IN",
        }}
      />
    </>
  );
}
