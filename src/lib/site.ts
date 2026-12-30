/**
 * Business-wide facts. Everything here was read from lucky-hostels.com
 * (home and contact pages, 15 Nov 2026). Change it here and it changes everywhere.
 */
export const site = {
  name: "Lucky Hostels",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lucky-hostels.com").replace(/\/$/, ""),
  city: "Chennai",
  region: "Tamil Nadu",
  phoneDisplay: "+91 78258 29272",
  phoneHref: "tel:+917825829272",
  /** Digits only, country code first. Assumed to be the same number as the phone line: confirm. */
  whatsappNumber: "917825829272",
  email: "luckyhostelschennai@gmail.com",
  description:
    "Boys' and girls' hostels and PG rooms in Tambaram, Velachery, Puzhuthivakkam, Ashok Nagar and Jafferkhanpet, Chennai. Homely food, Wi-Fi, live room availability and the monthly rent for every room.",
  /** The live site links its social icons to "#". Add real profile URLs here and they appear in the footer. */
  social: [] as { label: string; href: string }[],
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/hostels", label: "Find a Hostel" },
  { href: "/boys-hostels", label: "Boys' Hostels" },
  { href: "/womens-hostels", label: "Women's Hostels" },
  { href: "/locations", label: "Locations" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function waLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const waMessages = {
  general: "Hi Lucky Hostels, I am looking for a place to stay in Chennai. Please share the available rooms, monthly rent and joining details.",
  property: (area: string) =>
    `Hi Lucky Hostels, I am interested in your ${area} property. Please share the availability, monthly rent and joining details.`,
  room: (sharing: number, area?: string) =>
    `Hi Lucky Hostels, I am interested in a ${sharing === 1 ? "single room" : `${sharing}-sharing room`}${
      area ? ` at your ${area} hostel` : ""
    }. Please confirm a bed is free, the monthly rent with and without food, and the joining details.`,
  photos: "Hi Lucky Hostels, could you send me current photos of the rooms, bathrooms and dining area?",
};

export function mapsSearch(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
export function mapsDirections(origin: string, destination: string) {
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}`;
}
export function mapsEmbed(query: string) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=m&z=15&output=embed&iwloc=near`;
}
