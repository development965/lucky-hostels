import { CalendarDays, MessageCircle, PenLine, Phone } from "lucide-react";
import Link from "next/link";
import { site, waLink, waMessages } from "@/lib/site";

/** Mobile: one quiet bar with the four ways to reach us. Desktop: a single floating WhatsApp button. */
export function ContactBars() {
  const item = "flex min-h-14 flex-1 flex-col items-center justify-center gap-1 text-[0.8125rem] font-semibold active:bg-paper-2";
  return (
    <>
      <nav
        aria-label="Quick contact"
        data-section="mobile_sticky_bar"
        className="fixed inset-x-0 bottom-0 z-30 flex bg-white pb-[env(safe-area-inset-bottom)] text-ink shadow-[0_-1px_0_rgb(12_52_65/0.1),0_-10px_30px_rgb(12_52_65/0.08)] md:hidden"
      >
        <a href={site.phoneHref} className={item}>
          <Phone size={19} aria-hidden="true" />
          Call
        </a>
        <a href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer" className={`${item} text-wa`}>
          <MessageCircle size={19} aria-hidden="true" />
          WhatsApp
        </a>
        <Link href="/visit" className={item}>
          <CalendarDays size={19} aria-hidden="true" />
          Visit
        </Link>
        <Link href="/contact" data-cta="enquire" className={`${item} bg-accent text-white`}>
          <PenLine size={19} aria-hidden="true" />
          Enquire
        </Link>
      </nav>
      <a
        href={waLink(waMessages.general)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Lucky Hostels on WhatsApp"
        data-section="floating_whatsapp"
        className="group fixed bottom-6 right-6 z-30 hidden h-14 items-center gap-0 rounded-full bg-wa px-4 text-white shadow-[0_10px_30px_rgb(12_52_65/0.25)] transition-transform duration-300 ease-out-strong hover:-translate-y-1 md:inline-flex"
      >
        <MessageCircle size={24} aria-hidden="true" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap font-semibold transition-[max-width,margin] duration-500 ease-out-strong group-hover:ml-2 group-hover:max-w-40 group-focus-visible:ml-2 group-focus-visible:max-w-40">
          WhatsApp us
        </span>
      </a>
    </>
  );
}
