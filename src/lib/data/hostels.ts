/**
 * The hostels, their neighbourhoods and their published facts.
 *
 * The list of hostels matches the hostel-management database (table `branches`,
 * ids B001 to B008). Room types, rents and free beds are NOT here: they are read
 * live from that database (see src/lib/services/availability.ts).
 *
 * Addresses marked addressVerified were published on the old lucky-hostels.com.
 * For the others the database only names the locality, so the site shows that and
 * asks people to call for the exact door.
 */

export type Gender = "men" | "women";

export type AmenityKey =
  | "wifi"
  | "food"
  | "cctv"
  | "security"
  | "warden"
  | "furnished"
  | "powerBackup"
  | "laundry"
  | "housekeeping"
  | "water"
  | "geyser"
  | "ac"
  | "attachedBath";

export const amenityLabels: Record<AmenityKey, string> = {
  wifi: "Wi-Fi",
  food: "Homely food",
  cctv: "CCTV",
  security: "24/7 security",
  warden: "Warden on site",
  furnished: "Furnished rooms",
  powerBackup: "Power backup",
  laundry: "Laundry / washing machine",
  housekeeping: "Housekeeping",
  water: "Purified drinking water",
  geyser: "Geyser",
  ac: "AC rooms available",
  attachedBath: "Attached bathroom",
};

/** Amenities the website lists for every Lucky Hostels property. Source: old site. */
export const everywhere: AmenityKey[] = ["wifi", "food", "cctv", "security", "warden", "furnished", "powerBackup", "laundry"];

export type Photo = { src: string; width: number; height: number; alt: string; caption: string };

export type Landmark = { name: string; kind: "Rail and metro" | "Bus" | "Colleges" | "Work" | "Hospitals" | "Shopping" };

/** A neighbourhood with one or more hostels. Used for the location filter and the area tiles. */
export type Area = {
  id: string;
  name: string;
  photo: Photo;
  blurb: string;
  landmarks: Landmark[];
};

export type Hostel = {
  slug: string;
  /** Id of this hostel in the hostel-management database (branches.id). */
  dbId: string;
  /** Neighbourhood id, see `areas`. */
  areaId: string;
  name: string;
  /** Short place label, unique per hostel: "Tambaram", "Velachery Phase II". */
  area: string;
  gender: Gender;
  category: string;
  addressLines: string[];
  postalCode: string | null;
  mapQuery: string;
  /** true = full street address published on the old website. false = locality only. */
  addressVerified: boolean;
  /** A genuine Lucky Hostels photograph used on cards. The old site does not say which hostel each shows. */
  cover: Photo;
  areaPhoto: Photo;
  intro: string;
  amenities: AmenityKey[];
  /** Amenities named on this hostel's own flyer (subset of amenities). */
  flyerAmenities: AmenityKey[];
  mealsPerDay: number | null;
  landmarks: Landmark[];
  /** Names people search for this hostel by (from Google Search Console), used as alternateName. */
  aka: string[];
  /** Neighbouring localities, for "near X" wording. */
  near: string[];
  /** title is used as the full page title (no site suffix). */
  seo: { title: string; description: string };
};

export const photos = {
  window: {
    src: "/images/room-window.jpg",
    width: 1280,
    height: 960,
    alt: "Bunk beds with checked mattresses beside a large window in a Lucky Hostels room",
    caption: "A shared room with bunk beds, a ceiling fan and a full-width window.",
  },
  lockers: {
    src: "/images/room-lockers.jpg",
    width: 1280,
    height: 960,
    alt: "Shared room with bunk beds and a wall of numbered lockers",
    caption: "Every bed has a number, and a locker with the same number and its own key.",
  },
  dorm: {
    src: "/images/room-dorm.jpg",
    width: 1280,
    height: 960,
    alt: "Long shared room with a row of bunk beds, a desk and ceiling lights",
    caption: "A larger shared room, photographed while the new mattresses were still wrapped.",
  },
  tiled: {
    src: "/images/room-tiled.jpg",
    width: 1280,
    height: 576,
    alt: "Tiled room with two bunk beds and storage cupboards",
    caption: "A tiled room with bunk beds along two walls and cupboards by the door.",
  },
  corner: {
    src: "/images/room-corner.jpg",
    width: 1600,
    height: 712,
    alt: "Corner of a tiled room with bunk beds under two windows",
    caption: "Charging points at every bed, and daylight from two sides.",
  },
  exterior: {
    src: "/images/exterior-puzhuthivakkam.jpg",
    width: 395,
    height: 548,
    alt: "Front of the Lucky PG building in Puzhuthivakkam with its name banner on the gate",
    caption: "The Puzhuthivakkam building, Chinnammal Nagar.",
  },
  tambaram: {
    src: "/images/area-tambaram.jpg",
    width: 1600,
    height: 815,
    alt: "The painted entrance of Tambaram railway station",
    caption: "Tambaram railway station.",
  },
  velachery: {
    src: "/images/area-velachery.jpg",
    width: 1600,
    height: 1064,
    alt: "A wide main road in Velachery with palm trees",
    caption: "Velachery main road.",
  },
  ashokNagar: {
    src: "/images/area-ashok-nagar.jpg",
    width: 1200,
    height: 1600,
    alt: "The Ashok Pillar at the junction in Ashok Nagar",
    caption: "The Ashok Pillar, Ashok Nagar.",
  },
} satisfies Record<string, Photo>;

/** Genuine Lucky Hostels room photographs. The site does not say which property each shows. */
export const roomPhotos: Photo[] = [photos.window, photos.lockers, photos.corner, photos.dorm, photos.tiled];

const tambaramLandmarks: Landmark[] = [
  { name: "Tambaram railway station", kind: "Rail and metro" },
  { name: "Tambaram bus terminus", kind: "Bus" },
  { name: "Madras Christian College, East Tambaram", kind: "Colleges" },
  { name: "MEPZ Special Economic Zone", kind: "Work" },
  { name: "Hindu Mission Hospital, Tambaram", kind: "Hospitals" },
];

export const areas: Area[] = [
  {
    id: "tambaram",
    name: "Tambaram",
    photo: photos.tambaram,
    blurb: "In Tambaram, with the suburban trains, buses and colleges of south Chennai close by.",
    landmarks: tambaramLandmarks,
  },
  {
    id: "velachery",
    name: "Velachery",
    photo: photos.velachery,
    blurb: "In Velachery, for people working or studying in south Chennai.",
    landmarks: [
      { name: "Velachery MRTS station", kind: "Rail and metro" },
      { name: "Velachery bus terminus, Vijayanagar", kind: "Bus" },
      { name: "IIT Madras", kind: "Colleges" },
      { name: "Guru Nanak College", kind: "Colleges" },
      { name: "Phoenix Marketcity, Velachery", kind: "Shopping" },
    ],
  },
  {
    id: "puzhuthivakkam",
    name: "Puzhuthivakkam",
    photo: photos.exterior,
    blurb: "On a residential street in Chinnammal Nagar, Puzhuthivakkam, in south Chennai.",
    landmarks: [
      { name: "St. Thomas Mount station (suburban and metro)", kind: "Rail and metro" },
      { name: "Velachery MRTS station", kind: "Rail and metro" },
      { name: "Madipakkam bus stand", kind: "Bus" },
      { name: "Kilkattalai", kind: "Shopping" },
    ],
  },
  {
    id: "ashok-nagar",
    name: "Ashok Nagar",
    photo: photos.ashokNagar,
    blurb: "Off 9th Avenue in Ashok Nagar, in the middle of the city.",
    landmarks: [
      { name: "Ashok Nagar metro station", kind: "Rail and metro" },
      { name: "Ashok Pillar bus stop", kind: "Bus" },
      { name: "Vadapalani metro station", kind: "Rail and metro" },
      { name: "ESIC Hospital, K.K. Nagar", kind: "Hospitals" },
      { name: "Vadapalani", kind: "Shopping" },
    ],
  },
  {
    id: "jafferkhanpet",
    name: "Jafferkhanpet",
    photo: photos.corner,
    blurb: "In Jafferkhanpet, between Ashok Nagar and Guindy.",
    landmarks: [
      { name: "Ekkattuthangal metro station", kind: "Rail and metro" },
      { name: "Ashok Nagar metro station", kind: "Rail and metro" },
      { name: "Guindy Industrial Estate", kind: "Work" },
    ],
  },
];

type Entry = {
  dbId: string;
  slug: string;
  areaId: string;
  area: string;
  gender: Gender;
  category: string;
  addressLines: string[];
  postalCode?: string;
  mapQuery: string;
  verified: boolean;
  cover: Photo;
  extra?: AmenityKey[];
  flyer?: AmenityKey[];
  meals?: number;
  detail?: string;
  landmarks?: Landmark[];
};

/** One entry per hostel in the hostel-management database. */
const entries: Entry[] = [
  {
    dbId: "B003",
    slug: "tambaram-boys-hostel",
    areaId: "tambaram",
    area: "Tambaram",
    gender: "men",
    category: "Boys' hostel",
    addressLines: ["No. 35, Rajaji Road", "Tambaram West", "Chennai 600045"],
    postalCode: "600045",
    mapQuery: "Lucky Boys Hostel Rajaji Road, Tambaram West, Chennai 600045",
    verified: true,
    cover: photos.lockers,
    extra: ["ac", "housekeeping", "water", "geyser"],
    flyer: ["ac", "furnished", "housekeeping", "cctv", "water", "wifi", "food", "laundry", "geyser"],
    meals: 3,
    detail: "AC and non-AC rooms, three homely meals a day and a washing machine on the premises.",
  },
  {
    dbId: "B004",
    slug: "tambaram-sanatorium-boys-hostel",
    areaId: "tambaram",
    area: "Tambaram Sanatorium",
    gender: "men",
    category: "Boys' hostel",
    addressLines: ["Sanatorium, Tambaram", "Chennai"],
    mapQuery: "Tambaram Sanatorium, Chennai",
    verified: false,
    cover: photos.tiled,
    landmarks: [
      { name: "Tambaram Sanatorium railway station", kind: "Rail and metro" },
      { name: "Tambaram railway station", kind: "Rail and metro" },
      { name: "MEPZ Special Economic Zone", kind: "Work" },
      { name: "Madras Christian College, East Tambaram", kind: "Colleges" },
    ],
  },
  {
    dbId: "B008",
    slug: "mepz-tambaram-boys-hostel",
    areaId: "tambaram",
    area: "MEPZ, Tambaram",
    gender: "men",
    category: "Boys' hostel",
    addressLines: ["Near MEPZ, Tambaram", "Chennai"],
    mapQuery: "MEPZ Special Economic Zone, Tambaram, Chennai",
    verified: false,
    cover: photos.dorm,
    landmarks: [
      { name: "MEPZ Special Economic Zone", kind: "Work" },
      { name: "Tambaram Sanatorium railway station", kind: "Rail and metro" },
      { name: "Tambaram railway station", kind: "Rail and metro" },
      { name: "Tambaram bus terminus", kind: "Bus" },
    ],
  },
  {
    dbId: "B006",
    slug: "jafferkhanpet-boys-hostel",
    areaId: "jafferkhanpet",
    area: "Jafferkhanpet",
    gender: "men",
    category: "Boys' hostel",
    addressLines: ["Jafferkhanpet", "Chennai"],
    mapQuery: "Jafferkhanpet, Chennai",
    verified: false,
    cover: photos.window,
  },
  {
    dbId: "B001",
    slug: "puzhuthivakkam-womens-hostel",
    areaId: "puzhuthivakkam",
    area: "Puzhuthivakkam",
    gender: "women",
    category: "Women's hostel",
    addressLines: ["Door No. 27, Chinnammal Nagar", "Puzhuthivakkam", "Chennai 600091"],
    postalCode: "600091",
    mapQuery: "Door No. 27, Chinnammal Nagar, Puzhuthivakkam, Chennai 600091",
    verified: true,
    cover: photos.exterior,
  },
  {
    dbId: "B005",
    slug: "velachery-girls-hostel",
    areaId: "velachery",
    area: "Velachery",
    gender: "women",
    category: "Girls' hostel",
    addressLines: ["Velachery", "Chennai"],
    mapQuery: "Velachery, Chennai",
    verified: false,
    cover: photos.corner,
  },
  {
    dbId: "B002",
    slug: "velachery-phase-2-girls-hostel",
    areaId: "velachery",
    area: "Velachery Phase II",
    gender: "women",
    category: "Girls' hostel",
    addressLines: ["Velachery Phase II", "Chennai"],
    mapQuery: "Velachery, Chennai",
    verified: false,
    cover: photos.dorm,
  },
  {
    dbId: "B007",
    slug: "ashok-nagar-womens-hostel",
    areaId: "ashok-nagar",
    area: "Ashok Nagar",
    gender: "women",
    category: "Women's hostel",
    addressLines: ["New No. 10, 45th Street, Sarvamangala Nagar", "9th Avenue, Ashok Nagar", "Chennai 600083"],
    postalCode: "600083",
    mapQuery: "Lucky Womens Hostel, New no. 10, 45th street, Sarvamangala Nagar, 9th avenue, Ashok Nagar, Chennai 600083",
    verified: true,
    cover: photos.window,
  },
];

/**
 * Search wording per hostel, matched to what people type into Google (Search Console,
 * Aug to Nov 2026): "lucky womens pg velachery", "ladies hostel in ashok nagar", "pg near tambaram mepz".
 */
const searchTerms: Record<string, { title: string; lead: string; aka: string[]; near: string[] }> = {
  "tambaram-boys-hostel": {
    title: "Lucky Boys Hostel, Tambaram | Men's PG in Tambaram West, Chennai",
    lead: "A boys' hostel and men's PG on Rajaji Road, Tambaram West.",
    aka: ["Lucky Boys Hostel Tambaram", "Lucky Men's PG Tambaram", "Lucky Gents PG Tambaram"],
    near: ["Tambaram West", "Tambaram", "Chromepet", "MEPZ"],
  },
  "tambaram-sanatorium-boys-hostel": {
    title: "Lucky Men's PG, Tambaram Sanatorium | Boys' Hostel near MEPZ",
    lead: "A men's PG and boys' hostel in Tambaram Sanatorium, close to MEPZ and GST Road.",
    aka: ["Lucky Men's PG Tambaram Sanatorium", "Lucky Boys Hostel Sanatorium"],
    near: ["Tambaram Sanatorium", "MEPZ", "Chromepet", "Tambaram"],
  },
  "mepz-tambaram-boys-hostel": {
    title: "Lucky Men's PG near MEPZ, Tambaram | Boys' Hostel, Chennai",
    lead: "A men's PG near MEPZ in Tambaram, for people working in the MEPZ Special Economic Zone and students nearby.",
    aka: ["Lucky Boys Hostel MEPZ", "Lucky Men's PG MEPZ Tambaram"],
    near: ["MEPZ", "Tambaram Sanatorium", "Tambaram"],
  },
  "jafferkhanpet-boys-hostel": {
    title: "Lucky Men's PG, Jafferkhanpet | Boys' Hostel near Ashok Nagar & Guindy",
    lead: "A men's PG and boys' hostel in Jafferkhanpet, next to Ashok Nagar and a short ride from Guindy.",
    aka: ["Lucky Men's PG Jafferkhanpet", "Lucky Boys Hostel near Ashok Nagar", "Lucky Mens Hostel Guindy"],
    near: ["Ashok Nagar", "K.K. Nagar", "Ekkattuthangal", "Guindy"],
  },
  "puzhuthivakkam-womens-hostel": {
    title: "Lucky Women's PG, Puzhuthivakkam | Ladies Hostel near Velachery",
    lead: "A women's PG and ladies hostel in Puzhuthivakkam, between Velachery and Madipakkam.",
    aka: ["Lucky Women's PG Puzhuthivakkam", "Lucky Ladies Hostel Puzhuthivakkam", "Lucky PG"],
    near: ["Velachery", "Madipakkam", "Nanganallur", "Ullagaram"],
  },
  "velachery-girls-hostel": {
    title: "Lucky Women's PG in Velachery | Girls' Hostel & Ladies PG, Chennai",
    lead: "A women's PG and girls' hostel in Velachery for students and working women.",
    aka: ["Lucky Women's PG Velachery", "Lucky Girls Hostel Velachery", "Lucky Ladies Hostel Velachery", "Lucky PG Velachery"],
    near: ["Velachery", "Guindy", "Taramani", "Adambakkam"],
  },
  "velachery-phase-2-girls-hostel": {
    title: "Lucky Girls' Hostel, Velachery Phase II | Women's PG in Velachery",
    lead: "A girls' hostel and women's PG in Velachery Phase II.",
    aka: ["Lucky Girls Hostel Velachery Phase 2", "Lucky Women's PG Velachery Phase 2"],
    near: ["Velachery", "Guindy", "Taramani", "Adambakkam"],
  },
  "ashok-nagar-womens-hostel": {
    title: "Lucky Ladies Hostel, Ashok Nagar | Women's PG & Girls' Hostel, Chennai",
    lead: "A ladies hostel and women's PG off 9th Avenue, Ashok Nagar.",
    aka: ["Lucky Ladies Hostel Ashok Nagar", "Lucky Girls Hostel Ashok Nagar", "Lucky Women's PG Ashok Nagar"],
    near: ["Ashok Nagar", "K.K. Nagar", "Vadapalani", "West Mambalam"],
  },
};

export const hostels: Hostel[] = entries.map((e) => {
  const area = areas.find((x) => x.id === e.areaId)!;
  const who = e.gender === "men" ? "boys and men" : "girls and women";
  const label = e.category.replace(" hostel", " Hostel");
  const terms = searchTerms[e.slug];
  return {
    slug: e.slug,
    dbId: e.dbId,
    areaId: e.areaId,
    name: `Lucky ${label}, ${e.area}`,
    area: e.area,
    gender: e.gender,
    category: e.category,
    addressLines: e.addressLines,
    postalCode: e.postalCode ?? null,
    mapQuery: e.mapQuery,
    addressVerified: e.verified,
    cover: e.cover,
    areaPhoto: area.photo,
    intro: `${terms.lead} For ${who} only, students and working professionals alike. ${e.detail ?? "Shared rooms with homely food, Wi-Fi, CCTV and a warden on site."}`,
    amenities: [...everywhere, ...(e.extra ?? [])],
    flyerAmenities: e.flyer ?? [],
    mealsPerDay: e.meals ?? null,
    landmarks: e.landmarks ?? area.landmarks,
    aka: terms.aka,
    near: terms.near,
    seo: {
      title: terms.title,
      description: `Lucky ${label} in ${e.area}, Chennai, for ${who}. Shared rooms with homely food, Wi-Fi, CCTV and a warden. See room types, monthly rent and free beds, and book a visit.`,
    },
  };
});

export const getArea = (id: string) => areas.find((a) => a.id === id);
export const hostelsIn = (areaId: string) => hostels.filter((h) => h.areaId === areaId);

export const getHostel = (slug: string) => hostels.find((h) => h.slug === slug);
export const fullAddress = (h: Hostel) => h.addressLines.join(", ");
export const genderLabel = (g: Gender) => (g === "men" ? "Boys and men" : "Girls and women");
export const genderShort = (g: Gender) => (g === "men" ? "Boys" : "Girls");

/** "3 boys' hostels", "Girls' hostel", "1 boys' and 1 girls' hostel" for an area tile. */
export function areaSummary(areaId: string) {
  const list = hostelsIn(areaId);
  const men = list.filter((h) => h.gender === "men").length;
  const women = list.length - men;
  const part = (n: number, word: string) => (n === 1 ? `${word} hostel` : `${n} ${word} hostels`);
  if (men && women) return `${part(men, "boys'")} · ${part(women, "girls'")}`;
  return men ? part(men, "Boys'") : part(women, "Girls'");
}

const numberWords = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
export const inWords = (n: number) => numberWords[n] ?? String(n);

/** Genuine testimonials from the live site. Spelling and punctuation tidied; nothing added. */
export const testimonials = [
  {
    name: "Madhumita",
    quote: "Good accommodation, and if we need anything, immediate action is taken for us. We also felt safe and secure.",
  },
  { name: "Saran", quote: "Amazing place, really peaceful. The staying package is really worth it. All good." },
  { name: "Vignesh", quote: "Good and neat." },
];

export type Faq = { q: string; a: string; /** false = the business has not published this; the answer says so. */ verified: boolean };

/**
 * FAQ. Answers marked verified:false are honest holding answers. Replace the text
 * with the real policy and flip the flag when the business confirms it.
 */
export const faqs: Faq[] = [
  {
    q: "Is food included in the rent?",
    a: "Homely food is available at our hostels. Whether it is included in the rent depends on the hostel and the room, so tell us which room you want and we will confirm the rent with and without food. The Tambaram boys' hostel lists three homely meals a day on its notice.",
    verified: false,
  },
  {
    q: "Are monthly plans available?",
    a: "Yes. All our rents are monthly. They depend on the hostel and how many people share the room, and every hostel page lists its room types with the monthly rent and the beds free right now.",
    verified: true,
  },
  {
    q: "Are rooms available for working professionals?",
    a: "Yes. All eight hostels take both students and working professionals.",
    verified: true,
  },
  {
    q: "Is Wi-Fi available?",
    a: "Yes, Wi-Fi is available round the clock, along with power backup.",
    verified: true,
  },
  {
    q: "Is laundry available?",
    a: "Yes. Laundry is part of the amenities, and the Tambaram boys' hostel has a washing machine for residents.",
    verified: true,
  },
  {
    q: "Can I visit the hostel before booking?",
    a: "Please do. Pick a property, a date and a time on the visit page and we will call to confirm, or just ring us on +91 78258 29272.",
    verified: true,
  },
  {
    q: "How can parents contact the hostel?",
    a: "Parents can call or WhatsApp the same number residents use, +91 78258 29272, or write to luckyhostelschennai@gmail.com. Each hostel has a warden on site.",
    verified: true,
  },
  {
    q: "Is there a security deposit?",
    a: "The deposit is not published on our website yet. Ask when you call or WhatsApp and we will tell you the exact amount for the property and room you want before you decide.",
    verified: false,
  },
  {
    q: "What documents are required to join?",
    a: "We will confirm the exact list when you enquire. As with any PG, keep a government photo ID ready.",
    verified: false,
  },
  {
    q: "What are the check-in and check-out policies?",
    a: "Joining dates and notice periods are agreed with the hostel when you book. Ask us and we will explain them for your property before you pay anything.",
    verified: false,
  },
  {
    q: "Can I change my room sharing preference?",
    a: "Tell the warden or call us. A move to a room with more or fewer people sharing depends on which beds are free at your hostel at the time.",
    verified: false,
  },
  {
    q: "What is the cancellation or refund policy?",
    a: "Please ask for the refund terms before you pay. We will share them in writing on WhatsApp so there are no surprises.",
    verified: false,
  },
];
