import Image from "next/image";
import Link from "next/link";
import { hostels } from "@/lib/data/hostels";
import { nav, site, waLink, waMessages } from "@/lib/site";

const credits = [
  { title: "Tambaram Railway Station Entrance", by: "Kumuru", licence: "CC BY-SA 4.0", href: "https://commons.wikimedia.org/w/index.php?curid=114218303" },
  { title: "Velachery road", by: "Simply CVR", licence: "CC BY 2.0", href: "https://commons.wikimedia.org/wiki/File:Velachery_road.jpg" },
  { title: "Ashok Pillar", by: "Bkkumar", licence: "public domain", href: "https://commons.wikimedia.org/wiki/File:Ashok_Pillar.JPG" },
];

export async function Footer() {
  "use cache";
  const men = hostels.filter((h) => h.gender === "men");
  const women = hostels.filter((h) => h.gender === "women");
  const col = "flex flex-col gap-2.5 text-small";
  const head = "mb-4 font-sans text-small font-semibold text-sky";
  const a = "text-white/80 transition-colors hover:text-white";
  return (
    <footer data-section="footer" className="on-ink bg-ink text-white">
      <div className="check-strip" aria-hidden="true" />
      <div className="wrap pb-28 pt-16 md:pb-12 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Image src="/images/logo-white.png" alt="Lucky Hostels" width={635} height={100} className="h-7 w-auto" />
            <p className="mt-6 max-w-[34ch] text-white/80">
              Affordable, comfortable and safe rooms for students and working people in eight hostels across Chennai, with food that tastes like home.
            </p>
            <ul className="mt-8 flex flex-col gap-1 font-display text-title">
              <li>
                <a href={site.phoneHref} className="hover:text-sky">
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer" className="hover:text-sky">
                  WhatsApp us
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="break-all text-lead hover:text-sky">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-7">
            <nav aria-label="Footer" className={col}>
              <h2 className={head}>Explore</h2>
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className={a}>
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className={col}>
              <h2 className={head}>Boys and men</h2>
              {men.map((h) => (
                <Link key={h.slug} href={`/hostels/${h.slug}`} className={a}>
                  {h.area}
                </Link>
              ))}
              <h2 className={`${head} mt-6`}>Girls and women</h2>
              {women.map((h) => (
                <Link key={h.slug} href={`/hostels/${h.slug}`} className={a}>
                  {h.area}
                </Link>
              ))}
            </div>
            <div className={col}>
              <h2 className={head}>Help</h2>
              <Link href="/visit" className={a}>
                Book a visit
              </Link>
              <Link href="/contact" className={a}>
                Send an enquiry
              </Link>
              <Link href="/parents" className={a}>
                For parents
              </Link>
              <Link href="/#faq" className={a}>
                Questions
              </Link>
            </div>
            <div className={col}>
              <h2 className={head}>Small print</h2>
              <Link href="/privacy" className={a}>
                Privacy Policy
              </Link>
              <Link href="/terms" className={a}>
                Terms and Conditions
              </Link>
              {site.social.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className={a}>
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 text-small text-white/65 md:flex-row md:items-end md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}, Chennai. All rights reserved.
          </p>
          <p className="max-w-[70ch] md:pr-20 md:text-right">
            Neighbourhood pictures:{" "}
            {credits.map((c, i) => (
              <span key={c.href}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
                  {c.title}
                </a>{" "}
                by {c.by}, {c.licence}
                {i < credits.length - 1 ? "; " : ", via Wikimedia Commons. Room and building photographs are Lucky Hostels' own."}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
