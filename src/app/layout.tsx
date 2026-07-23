import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmileCraft Dental Clinic | Premium Dental Care",
  description: "Experience world-class dental care at SmileCraft Dental Clinic. We offer comprehensive dental services including cosmetic dentistry, orthodontics, implants, and more. Book your appointment today.",
  keywords: "dental clinic, dentist, teeth whitening, dental implants, orthodontics, cosmetic dentistry, root canal, dental care",
  authors: [{ name: "SmileCraft Dental Clinic" }],
  openGraph: {
    title: "SmileCraft Dental Clinic | Premium Dental Care",
    description: "Experience world-class dental care. Comprehensive dental services with cutting-edge technology.",
    type: "website",
    locale: "en_US",
    siteName: "SmileCraft Dental Clinic",
  },
  twitter: {
    card: "summary_large_image",
    title: "SmileCraft Dental Clinic | Premium Dental Care",
    description: "Experience world-class dental care. Comprehensive dental services with cutting-edge technology.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0ea5e9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Dentist",
              name: "SmileCraft Dental Clinic",
              description: "Premium dental care with cutting-edge technology",
              url: "https://smilecraft-dental.com",
              telephone: "+1-555-SMILE-01",
              address: {
                "@type": "PostalAddress",
                streetAddress: "123 Smile Boulevard",
                addressLocality: "New York",
                addressRegion: "NY",
                postalCode: "10001",
                addressCountry: "US",
              },
              openingHours: ["Mo-Fr 08:00-19:00", "Sa 09:00-17:00"],
              priceRange: "$$",
            }),
          }}
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
