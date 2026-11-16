/**
 * Google Analytics events. Every event carries the same three parameters,
 * which match the custom definitions created in GA:
 *
 *   section_name  where on the page the click happened   navbar, footer, hero, pricing …
 *   cta_name      what was clicked                        boys_hostels, whatsapp, call …
 *   click_source  which page the visitor was on           home, contact, velachery_girls_hostel …
 *
 * Events:
 *   cta_click      a link or marked button was clicked
 *   generate_lead  an enquiry or visit form was sent successfully
 *
 * How names are chosen:
 *   - `data-section="…"` on any ancestor sets section_name. Without it, the enclosing
 *     <section>'s heading id is used ("pricing-title" becomes "pricing").
 *   - `data-cta="…"` on the element sets cta_name. Without it, the name comes from where
 *     the link goes (see ctaFromHref).
 */

type Params = { section_name: string; cta_name: string; click_source: string };

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const snake = (s: string) =>
  s
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 40);

/** Fixed names for pages that would otherwise read ambiguously. */
const pageNames: Record<string, string> = {
  "/": "home",
  "/hostels": "find_hostel",
  "/visit": "book_visit",
  "/about": "about_us",
};

/** "/boys-hostels" → "boys_hostels", "/hostels/velachery-girls-hostel" → "velachery_girls_hostel". */
export function pageName(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return pageNames[path] ?? snake(path.split("/").pop() ?? "") ?? "unknown";
}

function ctaFromHref(href: string) {
  if (href.startsWith("tel:")) return "call";
  if (href.startsWith("mailto:")) return "email";
  if (/wa\.me|whatsapp\.com/.test(href)) return "whatsapp";
  if (/google\.[a-z.]+\/maps\/dir/.test(href)) return "directions";
  if (/google\.[a-z.]+\/maps/.test(href)) return "open_map";
  if (href.startsWith("#")) return `jump_${snake(href.slice(1))}`;
  try {
    const url = new URL(href, window.location.origin);
    if (url.origin !== window.location.origin) return `external_${snake(url.hostname.replace(/^www\./, ""))}`;
    if (url.hash.length > 1) return `jump_${snake(url.hash.slice(1))}`;
    return pageName(url.pathname);
  } catch {
    return "unknown";
  }
}

function sectionOf(el: Element) {
  const marked = el.closest<HTMLElement>("[data-section]");
  if (marked?.dataset.section) return marked.dataset.section;
  const block = el.closest("section, header, footer");
  if (block) {
    const labelled = block.getAttribute("aria-labelledby");
    if (labelled) return snake(labelled.replace(/-title$/, ""));
    const label = block.getAttribute("aria-label");
    if (label) return snake(label);
    return block.tagName.toLowerCase();
  }
  return "page_content";
}

function send(event: string, params: Params) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") window.gtag("event", event, params);
  else if (process.env.NODE_ENV !== "production") console.info(`[analytics] ${event}`, params);
}

/** Called once for every click on the page; ignores anything that is not a link or a marked element. */
export function trackClick(target: EventTarget | null) {
  if (!(target instanceof Element)) return;
  const el = target.closest<HTMLElement>("[data-cta], a[href]");
  if (!el) return;
  const cta = el.dataset.cta ?? ctaFromHref(el.getAttribute("href") ?? "");
  send("cta_click", { section_name: sectionOf(el), cta_name: cta, click_source: pageName(window.location.pathname) });
}

/** Called after the server has accepted an enquiry or a visit request. */
export function trackLead(form: "enquiry_form" | "visit_form") {
  send("generate_lead", { section_name: form, cta_name: `${form}_submit`, click_source: pageName(window.location.pathname) });
}
