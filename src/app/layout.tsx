import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Poppins } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@/components/Analytics";
import { ContactBars } from "@/components/ContactBars";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import "./globals.css";

/** Google Analytics measurement id. Loaded on the live site only, so local previews are not counted as visits. */
const GA_ID = "G-3XEPWPW4QX";

const poppins = Poppins({ variable: "--font-poppins", weight: ["500", "600", "700"], subsets: ["latin"], display: "swap" });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Lucky Hostels | Boys' Hostels and Women's PG in Chennai", template: "%s | Lucky Hostels" },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: "/",
    title: "Lucky Hostels | Boys' Hostels and Women's PG in Chennai",
    description: site.description,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "A Lucky Hostels shared room with bunk beds beside a large window" }],
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${poppins.variable} ${hanken.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-paper text-ink">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <ContactBars />
        <Analytics />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${site.url}/#organization`,
            name: site.name,
            url: site.url,
            logo: `${site.url}/images/logo.png`,
            email: site.email,
            telephone: "+917825829272",
            areaServed: { "@type": "City", name: "Chennai" },
            contactPoint: { "@type": "ContactPoint", telephone: "+917825829272", contactType: "reservations", areaServed: "IN" },
          }}
        />
        {process.env.NODE_ENV === "production" && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
