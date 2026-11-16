"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname; // closes itself when the route changes
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // On the homepage the header sits on the dark hero photograph until the page is scrolled.
  const overlay = pathname === "/" && !scrolled && !open;
  const light = overlay || open;

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <a href="#main" className="btn btn-ink sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]">
        Skip to content
      </a>
      <header
        data-section="navbar"
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,color] duration-500 ${
          scrolled && !open ? "bg-white/95 shadow-[0_1px_0_rgb(11_42_60/0.08),0_10px_30px_-20px_rgb(11_42_60/0.4)]" : "bg-transparent"
        } ${light ? "text-white" : "text-ink"}`}
      >
        <div className={`wrap flex items-center justify-between gap-6 transition-[height] duration-500 ${scrolled ? "h-16" : "h-20 md:h-24"}`}>
          <Link href="/" aria-label="Lucky Hostels, home" data-cta="logo" className="relative z-50 shrink-0">
            <Image
              src={light ? "/images/logo-white.png" : "/images/logo.png"}
              alt="Lucky Hostels"
              width={light ? 635 : 641}
              height={light ? 100 : 161}
              loading="eager"
              className={`w-auto transition-[height] duration-500 ${light ? "h-6 md:h-7" : scrolled ? "h-9" : "h-10 md:h-11"}`}
            />
          </Link>

          <nav aria-label="Main" className="hidden nav:block">
            <ul className="flex items-center gap-7">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className="group relative py-2 text-[0.9375rem] font-medium"
                  >
                    {n.label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-current transition-transform duration-500 ease-out-strong ${
                        isActive(n.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={site.phoneHref} className="hidden text-[0.9375rem] font-semibold md:mr-3 md:inline-flex md:items-center md:gap-2 nav:hidden min-[90rem]:inline-flex">
              <Phone size={16} aria-hidden="true" />
              {site.phoneDisplay}
            </a>
            <Link href="/hostels" data-cta="find_your_stay_button" className="btn btn-accent btn-sm hidden sm:inline-flex">
              Find your stay
            </Link>
            <button
              type="button"
              className={`relative z-50 grid h-11 w-11 place-items-center rounded-full nav:hidden ${light ? "bg-white/15 text-white" : "bg-paper-2 text-ink"}`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              data-cta={open ? "menu_close" : "menu_open"}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpenOn(open ? null : pathname)}
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            data-section="mobile_menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="on-ink fixed inset-0 z-30 overflow-y-auto bg-ink text-white nav:hidden"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="wrap flex min-h-dvh flex-col pb-24 pt-28 md:pb-10">
              <ul className="flex flex-col gap-1">
                {nav.map((n, i) => (
                  <motion.li
                    key={n.href}
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={n.href}
                      aria-current={isActive(n.href) ? "page" : undefined}
                      onClick={() => setOpenOn(null)}
                      className={`block py-2 font-display text-[clamp(1.9rem,8vw,3rem)] leading-tight ${isActive(n.href) ? "text-sky" : ""}`}
                    >
                      {n.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto grid gap-3 pt-10 sm:grid-cols-2">
                <Link href="/hostels" data-cta="find_your_stay_button" onClick={() => setOpenOn(null)} className="btn btn-accent">
                  Find your stay
                </Link>
                <a href={site.phoneHref} className="btn btn-on-ink">
                  <Phone size={18} aria-hidden="true" />
                  Call {site.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
