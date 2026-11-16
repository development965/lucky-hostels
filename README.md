# Lucky Hostels website

Hostel and PG discovery site for Lucky Hostels, Chennai. Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4, Motion, Lucide, React Hook Form + Zod.

```bash
npm install
cp .env.example .env.local   # optional: set LEADS_WEBHOOK_URL
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Where things live

| Path | What it is |
| --- | --- |
| `src/lib/data/hostels.ts` | **The only place business facts live**: properties, addresses, rate card, amenities, landmarks, testimonials, FAQ. Edit here and every page, filter, WhatsApp message and structured-data block follows. |
| `src/lib/site.ts` | Phone, WhatsApp number, email, navigation, social links, WhatsApp and Google Maps link builders. |
| `src/lib/search.ts` | Filter and sort logic and the URL format for `/hostels?area=…&for=…&budget=…`. |
| `src/lib/schemas.ts` | Zod schemas shared by the forms and the API routes. |
| `src/lib/services/` | Integration layer: `leads.ts` (server delivery), `client.ts` (form submit), `availability.ts` (bed counts). |
| `src/app/api/enquiry`, `src/app/api/visit` | POST endpoints. Validate, then call `deliverLead`. |
| `src/components/` | Header, footer, finder (filters, results, comparison), hero search, enquiry wizard, visit form, gallery, FAQ, motion helpers. |
| `src/proxy.ts` | Returns a real 404 for unknown `/hostels/<slug>` URLs. |

## Pages

`/` · `/hostels` (search) · `/hostels/[slug]` ×8 · `/boys-hostels` · `/womens-hostels` · `/locations` · `/parents` · `/about` · `/contact` (enquiry wizard) · `/visit` · `/privacy` · `/terms` · `/sitemap.xml` · `/robots.txt`

## Branches and hostels

There are four branches (Tambaram, Velachery, Puzhuthivakkam, Ashok Nagar) and each has a boys' hostel and a girls' hostel: eight hostels, defined in the `branches` and `wings` lists in `src/lib/data/hostels.ts`.

## Room availability

The homepage board, the hostel cards, the search results and every hostel page show free beds per room type as "5 beds available", "2 beds left", "Full" or "Call to check" (when nothing is reported). The numbers come from the first of these that is set:

1. **Google Sheet (recommended).** Make a sheet with the columns `hostel, room, beds, updated`, publish it to the web as CSV, and put the link in `AVAILABILITY_CSV_URL`. The warden changes a number on a phone and the site follows within about five minutes.

   | hostel | room | beds | updated |
   | --- | --- | --- | --- |
   | velachery-girls-hostel | 4-food | 3 | 2026-11-16 |
   | velachery-girls-hostel | 6-no-food | 0 | 2026-11-16 |

   Hostel ids: `tambaram-boys-hostel`, `tambaram-girls-hostel`, `velachery-mens-hostel`, `velachery-girls-hostel`, `puzhuthivakkam-boys-hostel`, `puzhuthivakkam-womens-hostel`, `ashok-nagar-boys-hostel`, `ashok-nagar-womens-hostel`.
   Room ids: `4-no-food`, `4-food`, `6-no-food`, `6-food`.

2. **Sample data.** `DEMO_AVAILABILITY=1` (set in `.env.local` for local preview) shows made-up numbers with a "Sample data" label. Never set it on the live site.
3. **File.** `src/lib/data/availability.json`, edited by hand and deployed.

The logic is in `src/lib/availability.ts` and `src/lib/services/availability.ts`.

## Leads

Set `LEADS_WEBHOOK_URL`. Until then nothing is stored or emailed: the confirmation screen says so and gives the visitor a pre-written WhatsApp message.

## Facts to confirm before launch

All content was taken from lucky-hostels.com on 15 Nov 2026. Search the data file for `verified: false` and check these:

0. **The four added hostels** (Tambaram girls, Velachery girls, Puzhuthivakkam boys, Ashok Nagar boys) use their branch address, the common amenities and room photos from other hostels. Supply each one's own address, amenities and photos.
1. WhatsApp runs on +91 78258 29272 (the site only lists it as a phone number). The property flyers also print +91 63804 28169 (Tambaram) and +91 78258 29276 (Velachery); they are not used here.
2. The rate card (₹6,500 / ₹7,000 / ₹8,000) applies at all four properties, and the price of 6 sharing with food, which the old site lists without a price.
3. Deposit, documents, check-in/out, room changes and refunds (FAQ holding answers).
4. AC room rates at Tambaram; meal timings and menus.
5. Tambaram is called "Boys' Hostel" here (as on its flyer and map listing); the old contact page says "Mens' Hostel".
6. Nearby places are well-known landmarks in each neighbourhood, added from general knowledge of Chennai, not supplied by the business. No distances are claimed; each links to live Google Maps directions.
7. Which property each room photograph shows. Only the Puzhuthivakkam exterior is attributed.
8. Privacy Policy and Terms are drafts and are set to `noindex`.
9. Social profile URLs (the old site links them to `#`). Add them to `site.social`.

## Picture credits

Room and building photographs are Lucky Hostels' own. Neighbourhood pictures, credited in the footer: "Tambaram Railway Station Entrance" by Kumuru (CC BY-SA 4.0), "Velachery road" by Simply CVR (CC BY 2.0), "Ashok Pillar" by Bkkumar (public domain), all via Wikimedia Commons. Replace them with photographs of each building when available (`photos` in the data file, set `coverIsProperty: true`).
# lucky-hostels
