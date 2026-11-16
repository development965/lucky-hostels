import { CalendarDays, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { site, waLink, waMessages } from "@/lib/site";

export function CtaRow({ area, slug, onInk = false }: { area?: string; slug?: string; onInk?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a className="btn btn-wa" href={waLink(area ? waMessages.property(area) : waMessages.general)} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={18} aria-hidden="true" />
        WhatsApp enquiry
      </a>
      <Link className={`btn ${onInk ? "btn-accent" : "btn-ink"}`} href={slug ? `/visit?hostel=${slug}` : "/visit"}>
        <CalendarDays size={18} aria-hidden="true" />
        Book a visit
      </Link>
      <a className={`btn ${onInk ? "btn-on-ink" : "btn-quiet"}`} href={site.phoneHref}>
        <Phone size={18} aria-hidden="true" />
        {site.phoneDisplay}
      </a>
    </div>
  );
}
