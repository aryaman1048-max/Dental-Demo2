import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/shared/FloatingWhatsApp";
import { CLINIC_INFO } from "@/lib/constants";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${CLINIC_INFO.name} — ${CLINIC_INFO.tagline}`,
    template: `%s | ${CLINIC_INFO.name}`,
  },
  description:
    "Advanced dental care with a gentle touch — trusted by 5,000+ patients in Jaipur. Dental implants, orthodontics, smile makeovers, root canals and more.",
  keywords: [
    "dentist Jaipur",
    "dental clinic Jaipur",
    "dental implants Jaipur",
    "orthodontist Jaipur",
    "Invisalign Jaipur",
    "teeth whitening Jaipur",
    "SmileCraft Dental",
  ],
  authors: [{ name: "SmileCraft Dental" }],
  creator: "SmileCraft Dental",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: CLINIC_INFO.website,
    siteName: CLINIC_INFO.name,
    title: `${CLINIC_INFO.name} — ${CLINIC_INFO.tagline}`,
    description:
      "Advanced dental care with a gentle touch — trusted by 5,000+ patients in Jaipur.",
  },
  metadataBase: new URL(CLINIC_INFO.website),
};

export const viewport = {
  themeColor: "#0B6E4F",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: CLINIC_INFO.name,
  description: "Advanced dental care clinic in Jaipur",
  url: CLINIC_INFO.website,
  telephone: CLINIC_INFO.phone,
  email: CLINIC_INFO.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "B-204, Vaishali Nagar",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    postalCode: "302021",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: CLINIC_INFO.geo.lat,
    longitude: CLINIC_INFO.geo.lng,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday"],
      opens: "10:00",
      closes: "14:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "500",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
