import type { Metadata } from "next";
import Image from "next/image";
import { ClosingCta } from "@/components/ClosingCta";
import { PageIntro } from "@/components/PageIntro";
import { Parallax } from "@/components/Parallax";
import { Reveal, Stagger, StaggerItem, Unmask } from "@/components/Reveal";
import { photos } from "@/lib/data/hostels";

export const metadata: Metadata = {
  title: { absolute: "About Lucky Hostels | Hostels and PG in Chennai" },
  description: "Lucky Hostels runs boys' hostels and women's PG accommodation in four Chennai neighbourhoods: affordable, comfortable and safe, with homely food.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About Lucky Hostels" },
};

const audiences = [
  {
    who: "If you are a student",
    text: "You need a bed you can afford, food you do not have to think about and Wi-Fi that works when an assignment is due. A 6-sharing bed starts at ₹6,500 a month, and you can add meals or leave them out.",
  },
  {
    who: "If you have just started working",
    text: "You need a short commute and a clean room to come back to. Our hostels sit in Tambaram, Velachery, Puzhuthivakkam and Ashok Nagar, with laundry and power backup so the small things do not eat your evenings.",
  },
  {
    who: "If you are a parent",
    text: "You need to know who is looking after the place. Each hostel has a warden, CCTV and round-the-clock security, and you can call the same number your son or daughter does.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro crumbs={[{ label: "About Us", href: "/about" }]} title={["A place that feels", "a little like home"]}>
        <p>Lucky Hostels offers affordable, comfortable and safe rooms in Chennai for people who have left home to study or work.</p>
      </PageIntro>

      <section className="wrap section pt-14 md:pt-20" aria-labelledby="story-title">
        <div className="grid-12 gap-y-10">
          <Unmask className="col-span-12 md:col-span-7">
            <Parallax className="pic aspect-[4/3]" amount={5}>
              <Image src={photos.window.src} alt={photos.window.alt} fill preload sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
            </Parallax>
          </Unmask>
          <Stagger className="col-span-12 md:col-span-4 md:col-start-9 md:self-end">
            <StaggerItem>
              <h2 id="story-title" className="text-title">
                What we do
              </h2>
            </StaggerItem>
            <StaggerItem>
              <p className="mt-4">
                We run four branches, each with a hostel for boys and a hostel for girls. Rooms are shared between four or six people, furnished, and looked after by a dedicated warden
                at each hostel.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p className="mt-4">
                We keep it simple on purpose. A fair monthly rent, food that tastes like it was cooked at home, and a building where you feel safe walking in at any
                hour.
              </p>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <section className="section bg-paper-2" aria-labelledby="who-title">
        <div className="wrap">
          <Reveal>
            <h2 id="who-title" className="max-w-[18ch] text-head">
              Who stays with us
            </h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-12 md:mt-16 md:grid-cols-3 md:gap-10">
            {audiences.map((a) => (
              <StaggerItem key={a.who}>
                <h3 className="text-title">{a.who}</h3>
                <p className="mt-4">{a.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="promise-title">
        <div className="grid-12 items-center gap-y-10">
          <Reveal className="col-span-12 md:col-span-5">
            <h2 id="promise-title" className="text-head">
              What this website will not do
            </h2>
            <p className="mt-6 max-w-[42ch]">
              It will not show you a photo of a room that is not ours, hide the price list, or tell you a bed is free when nobody has checked. Where something is not
              published yet, it says so and asks you to call.
            </p>
          </Reveal>
          <Unmask className="col-span-10 col-start-2 md:col-span-5 md:col-start-8">
            <div className="pic relative aspect-[4/3]">
              <Image src={photos.lockers.src} alt={photos.lockers.alt} fill sizes="(min-width: 768px) 40vw, 84vw" className="object-cover" />
            </div>
            <p className="caption">{photos.lockers.caption}</p>
          </Unmask>
        </div>
      </section>
      <ClosingCta title="Come and see for yourself" />
    </>
  );
}
