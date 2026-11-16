/**
 * The single source of truth for properties, rooms and prices.
 *
 * Every value marked "site" was read from lucky-hostels.com on 15 Nov 2026.
 * Values marked "flyer" come from the two property flyers in the site's media library.
 * Nothing here is invented: where the business has not published a fact the field is
 * null and the interface says "ask us" instead of guessing.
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

/** Amenities the website lists for every Lucky Hostels property. Source: site. */
const everywhere: AmenityKey[] = ["wifi", "food", "cctv", "security", "warden", "furnished", "powerBackup", "laundry"];

export type RoomPlan = {
  id: string;
  sharing: 4 | 6;
  food: boolean;
  /** Monthly rent in rupees. null = offered, but no price is published. */
  price: number | null;
};

/** Published rate card. Source: site, pricing section and "What we offer". */
export const ratePlans: RoomPlan[] = [
  { id: "6-no-food", sharing: 6, food: false, price: 6500 },
  { id: "4-no-food", sharing: 4, food: false, price: 7000 },
  { id: "4-food", sharing: 4, food: true, price: 8000 },
  { id: "6-food", sharing: 6, food: true, price: null },
];

export const startingPrice = Math.min(...ratePlans.flatMap((p) => (p.price === null ? [] : [p.price])));

export const planName = (p: RoomPlan) => `${p.sharing} sharing, ${p.food ? "with food" : "without food"}`;

export type Photo = { src: string; width: number; height: number; alt: string; caption: string };

export type Landmark = { name: string; kind: "Rail and metro" | "Bus" | "Colleges" | "Work" | "Hospitals" | "Shopping" };

/** A branch is a neighbourhood. Every branch has a boys' hostel and a girls' hostel. */
export type Branch = {
  id: string;
  area: string;
  /** The address published on lucky-hostels.com for this branch. */
  addressLines: string[];
  postalCode: string;
  mapQuery: string;
  areaPhoto: Photo;
  blurb: string;
  landmarks: Landmark[];
};

export type Hostel = {
  slug: string;
  branch: string;
  name: string;
  area: string;
  gender: Gender;
  category: string;
  addressLines: string[];
  postalCode: string;
  mapQuery: string;
  /**
   * true  = this address is published for this hostel on the old website.
   * false = the branch address is shown; confirm this hostel's own door number.
   */
  addressVerified: boolean;
  /** A genuine Lucky Hostels photograph used on cards. */
  cover: Photo;
  areaPhoto: Photo;
  intro: string;
  amenities: AmenityKey[];
  /** Amenities named on this hostel's own flyer (subset of amenities). */
  flyerAmenities: AmenityKey[];
  mealsPerDay: number | null;
  plans: RoomPlan[];
  landmarks: Landmark[];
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

export const branches: Branch[] = [
  {
    id: "tambaram",
    area: "Tambaram",
    addressLines: ["No. 35, Rajaji Road", "Tambaram West", "Chennai 600045"],
    postalCode: "600045",
    mapQuery: "Lucky Boys Hostel Rajaji Road, Tambaram West, Chennai 600045",
    areaPhoto: photos.tambaram,
    blurb: "On Rajaji Road in Tambaram West, with the suburban trains and buses of Tambaram close by.",
    landmarks: [
      { name: "Tambaram railway station", kind: "Rail and metro" },
      { name: "Tambaram bus terminus", kind: "Bus" },
      { name: "Madras Christian College, East Tambaram", kind: "Colleges" },
      { name: "MEPZ Special Economic Zone", kind: "Work" },
      { name: "Hindu Mission Hospital, Tambaram", kind: "Hospitals" },
    ],
  },
  {
    id: "velachery",
    area: "Velachery",
    addressLines: ["Door No. R-79, 11th Street", "TNHB Colony, Velachery", "Chennai 600042"],
    postalCode: "600042",
    mapQuery: "Door No. R-79, 11th street TNHB colony, Velachery, Chennai - 600042",
    areaPhoto: photos.velachery,
    blurb: "In TNHB Colony, Velachery, for people working or studying in south Chennai.",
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
    area: "Puzhuthivakkam",
    addressLines: ["Door No. 27, Chinnammal Nagar", "Puzhuthivakkam", "Chennai 600091"],
    postalCode: "600091",
    mapQuery: "Door No. 27, Chinnammal Nagar, Puzhuthivakkam, Chennai 600091",
    areaPhoto: photos.exterior,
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
    area: "Ashok Nagar",
    addressLines: ["New No. 10, 45th Street, Sarvamangala Nagar", "9th Avenue, Ashok Nagar", "Chennai 600083"],
    postalCode: "600083",
    mapQuery: "Lucky Womens Hostel, New no. 10, 45th street, Sarvamangala Nagar, 9th avenue, Ashok Nagar, Chennai 600083",
    areaPhoto: photos.ashokNagar,
    blurb: "Off 9th Avenue in Ashok Nagar, in the middle of the city.",
    landmarks: [
      { name: "Ashok Nagar metro station", kind: "Rail and metro" },
      { name: "Ashok Pillar bus stop", kind: "Bus" },
      { name: "Vadapalani metro station", kind: "Rail and metro" },
      { name: "ESIC Hospital, K.K. Nagar", kind: "Hospitals" },
      { name: "Vadapalani", kind: "Shopping" },
    ],
  },
];

/**
 * One entry per hostel. `verified` marks the hostel whose address, name and flyer
 * were on the old website; the other one at each branch was added on the owner's
 * word that every branch has both a boys' and a girls' hostel.
 */
type Wing = {
  branch: string;
  gender: Gender;
  slug: string;
  category: string;
  verified: boolean;
  cover: Photo;
  extra?: AmenityKey[];
  flyer?: AmenityKey[];
  meals?: number;
  detail?: string;
};

const wings: Wing[] = [
  { branch: "tambaram", gender: "men", slug: "tambaram-boys-hostel", category: "Boys' hostel", verified: true, cover: photos.lockers, extra: ["ac", "housekeeping", "water", "geyser"], flyer: ["ac", "furnished", "housekeeping", "cctv", "water", "wifi", "food", "laundry", "geyser"], meals: 3, detail: "AC and non-AC rooms, three homely meals a day and a washing machine on the premises." },
  { branch: "tambaram", gender: "women", slug: "tambaram-girls-hostel", category: "Girls' hostel", verified: false, cover: photos.window },
  { branch: "velachery", gender: "men", slug: "velachery-mens-hostel", category: "Men's PG", verified: true, cover: photos.dorm, extra: ["attachedBath", "water"], flyer: ["food", "wifi", "water", "cctv", "attachedBath"], meals: 3, detail: "Spacious rooms with attached bathrooms, three homely meals a day and purified drinking water round the clock." },
  { branch: "velachery", gender: "women", slug: "velachery-girls-hostel", category: "Girls' hostel", verified: false, cover: photos.corner },
  { branch: "puzhuthivakkam", gender: "men", slug: "puzhuthivakkam-boys-hostel", category: "Boys' hostel", verified: false, cover: photos.tiled },
  { branch: "puzhuthivakkam", gender: "women", slug: "puzhuthivakkam-womens-hostel", category: "Women's hostel", verified: true, cover: photos.exterior },
  { branch: "ashok-nagar", gender: "men", slug: "ashok-nagar-boys-hostel", category: "Boys' hostel", verified: false, cover: photos.lockers },
  { branch: "ashok-nagar", gender: "women", slug: "ashok-nagar-womens-hostel", category: "Women's hostel", verified: true, cover: photos.window },
];

export const hostels: Hostel[] = wings.map((w) => {
  const b = branches.find((x) => x.id === w.branch)!;
  const who = w.gender === "men" ? "boys and men" : "girls and women";
  const label = w.category.replace(" hostel", " Hostel");
  return {
    slug: w.slug,
    branch: b.id,
    name: `Lucky ${label}, ${b.area}`,
    area: b.area,
    gender: w.gender,
    category: w.category,
    addressLines: b.addressLines,
    postalCode: b.postalCode,
    mapQuery: b.mapQuery,
    addressVerified: w.verified,
    cover: w.cover,
    areaPhoto: b.areaPhoto,
    intro: `${b.blurb} A hostel for ${who} only, students and working professionals alike. ${w.detail ?? "Shared rooms with homely food, Wi-Fi, CCTV and a warden on site."}`,
    amenities: [...everywhere, ...(w.extra ?? [])],
    flyerAmenities: w.flyer ?? [],
    mealsPerDay: w.meals ?? null,
    plans: ratePlans,
    landmarks: b.landmarks,
    seo: {
      title: `${label} in ${b.area}, Chennai`,
      description: `Lucky ${label} in ${b.area}, Chennai, for ${who}. Shared rooms with homely food, Wi-Fi, CCTV and a warden. Rents from ₹6,500 a month. Check room availability and book a visit.`,
    },
  };
});

export const getBranch = (id: string) => branches.find((b) => b.id === id);

export const getHostel = (slug: string) => hostels.find((h) => h.slug === slug);
export const fullAddress = (h: Hostel) => h.addressLines.join(", ");
export const genderLabel = (g: Gender) => (g === "men" ? "Boys and men" : "Girls and women");
export const genderShort = (g: Gender) => (g === "men" ? "Boys" : "Girls");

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
    a: "You choose. Every room type comes with food or without it. A 4-sharing bed is ₹8,000 a month with food and ₹7,000 without. The boys' hostels at Tambaram and Velachery list three homely meals a day on their notices.",
    verified: true,
  },
  {
    q: "Are monthly plans available?",
    a: "Yes. All our rents are monthly: ₹6,500 for a 6-sharing bed without food, ₹7,000 for 4-sharing without food and ₹8,000 for 4-sharing with food.",
    verified: true,
  },
  {
    q: "Are rooms available for working professionals?",
    a: "Yes. Our plans are made for both students and working professionals, at every branch, in both the boys' and the girls' hostels.",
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
    a: "Tell the warden or call us. A move between 4-sharing and 6-sharing depends on which beds are free at your property at the time.",
    verified: false,
  },
  {
    q: "What is the cancellation or refund policy?",
    a: "Please ask for the refund terms before you pay. We will share them in writing on WhatsApp so there are no surprises.",
    verified: false,
  },
];
