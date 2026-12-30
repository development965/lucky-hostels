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
| `src/lib/data/hostels.ts` | **The only place business facts live**: hostels, addresses, amenities, landmarks, testimonials, FAQ (room types and rents come from the database). Edit here and every page, filter, WhatsApp message and structured-data block follows. |
| `src/lib/site.ts` | Phone, WhatsApp number, email, navigation, social links, WhatsApp and Google Maps link builders. |
| `src/lib/search.ts` | Filter and sort logic and the URL format for `/hostels?area=…&for=…&budget=…`. |
| `src/lib/schemas.ts` | Zod schemas shared by the forms and the API routes. |
| `src/lib/services/` | Integration layer: `leads.ts` (server delivery), `client.ts` (form submit), `availability.ts` (bed counts). |
| `src/app/api/enquiry`, `src/app/api/visit` | POST endpoints. Validate, then call `deliverLead`. |
| `src/components/` | Header, footer, finder (filters, results, comparison), hero search, enquiry wizard, visit form, gallery, FAQ, motion helpers. |
| `src/proxy.ts` | Returns a real 404 for unknown `/hostels/<slug>` URLs. |

## Pages

`/` · `/hostels` (search) · `/hostels/[slug]` ×8 (from the database) · `/boys-hostels` · `/womens-hostels` · `/locations` · `/parents` · `/about` · `/contact` (enquiry wizard) · `/visit` · `/privacy` · `/terms` · `/sitemap.xml` · `/robots.txt`

## Hostels

The eight hostels match the hostel-management database (table `branches`, B001 to B008) and are listed in `src/lib/data/hostels.ts`:

| Database | Hostel | Page |
| --- | --- | --- |
| B003 | Boys, Tambaram (Rajaji Road) | `/hostels/tambaram-boys-hostel` |
| B004 | Boys, Tambaram Sanatorium | `/hostels/tambaram-sanatorium-boys-hostel` |
| B008 | Boys, MEPZ Tambaram | `/hostels/mepz-tambaram-boys-hostel` |
| B006 | Boys, Jafferkhanpet | `/hostels/jafferkhanpet-boys-hostel` |
| B001 | Women, Puzhuthivakkam | `/hostels/puzhuthivakkam-womens-hostel` |
| B005 | Girls, Velachery | `/hostels/velachery-girls-hostel` |
| B002 | Girls, Velachery Phase II | `/hostels/velachery-phase-2-girls-hostel` |
| B007 | Women, Ashok Nagar | `/hostels/ashok-nagar-womens-hostel` |

A new hostel in the database needs an entry in `hostels.ts` (slug, name, address, photo) before it appears on the site.

## Room types, rents and availability

Room sizes, monthly rents and free beds come live from the hostel-management database (MySQL on Hostinger), refreshed about once a minute. The code is in `src/lib/services/availability.ts`. It reads only rooms, bed counts and rents: no resident's name, phone or ID leaves the database.

- **Free beds per room** = beds in the room minus active residents assigned to it.
- **Residents without a room**: anyone active, billed this month or last, but with no room assigned, is also taken off that hostel's free beds, so a bed is never shown free when someone is probably in it. Assigning every resident to a room in the hostel app makes the website numbers exact.
- **If the database cannot be reached**, rooms and rents come from `src/lib/data/rooms.snapshot.json` (taken on 17 Nov 2026) and every room says "Call to check".

Settings (`.env.local` locally, the host's environment variables in production):

```
DB_HOST=        # localhost on Hostinger; the MySQL hostname on Vercel (Remote MySQL must allow it)
DB_PORT=3306
DB_NAME=u696664932_newapphostel
DB_USER=        # ideally a separate user for the website
DB_PASSWORD=
DB_SSL=         # 1 on Vercel: encrypted, certificate-checked connection (needs the *.hstgr.io hostname)
```

**On Vercel**: Vercel has no fixed outgoing IP unless the project has **Static IPs** (Pro plan add-on, Settings > Networking). Enable them in the Mumbai region (`bom1`, which `vercel.json` pins the functions to), add the two IPs in hPanel > Databases > Remote MySQL, and set `DB_SSL=1`. Builds use other IPs unless "Use for builds" is on; without it the build falls back to the snapshot and the live numbers appear within a minute of the first visit.

Local development: run `npm run db:tunnel` in a second terminal (an SSH tunnel to Hostinger on port 3307; it uses the `techmaax` entry in `~/.ssh/config`), put the password in `.env.local`, then `npm run dev`.

## Leads

Every enquiry and visit request is saved in the `website_enquiries` table of the hostel-management database, using the same `DB_*` settings as availability. The code is in `src/lib/services/leads.ts`; the table is defined in `db/website_enquiries.sql` (run it once on a new database). Times are stored in UTC.

`LEADS_WEBHOOK_URL` is optional: when set, each lead is also POSTed there as JSON. If a lead reaches neither, the confirmation screen asks the visitor to send a pre-written WhatsApp message instead.

## Facts to confirm before launch

All content was taken from lucky-hostels.com on 15 Nov 2026. Search the data file for `verified: false` and check these:

0. **Addresses**: Tambaram Sanatorium, MEPZ, Jafferkhanpet, Velachery and Velachery Phase II show only their locality. Add each door number and PIN in `src/lib/data/hostels.ts`.
1. WhatsApp runs on +91 78258 29272 (the site only lists it as a phone number). The property flyers also print +91 63804 28169 (Tambaram) and +91 78258 29276 (Velachery); they are not used here.
2. Whether food is included in the database rents, and the rent with and without food. The site currently asks people to confirm it.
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
