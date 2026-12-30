/**
 * Plain JavaScript on purpose: Hostinger wraps this file in its own generated config,
 * and a TypeScript config fails to load there.
 *
 * @type {import("next").NextConfig}
 */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  /** The MySQL driver for live availability runs on the server only and is not bundled. */
  serverExternalPackages: ["mysql2"],
  /** Addresses from the old WordPress site, sent permanently to their new pages so search rankings carry over. */
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/faqs", destination: "/#faq", permanent: true },
      { source: "/pricing-packages", destination: "/#pricing", permanent: true },
      // Hostel pages from the first build that are not in the hostel database.
      { source: "/hostels/tambaram-girls-hostel", destination: "/womens-hostels", permanent: true },
      { source: "/hostels/velachery-mens-hostel", destination: "/boys-hostels", permanent: true },
      { source: "/hostels/puzhuthivakkam-boys-hostel", destination: "/boys-hostels", permanent: true },
      { source: "/hostels/ashok-nagar-boys-hostel", destination: "/boys-hostels", permanent: true },
    ];
  },
};

export default nextConfig;
