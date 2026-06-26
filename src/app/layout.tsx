import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://ppcstar.co.uk/#organization",
      name: "PPC STAR",
      url: "https://ppcstar.co.uk",
      logo: {
        "@type": "ImageObject",
        url: "https://ppcstar.co.uk/logo.png",
      },
      sameAs: [
        "https://www.linkedin.com/company/ppcstar",
        "https://twitter.com/ppcstar",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://ppcstar.co.uk/#service",
      name: "PPC STAR",
      description:
        "Premium PPC advertising agency specialising in Google Ads, Meta Ads, YouTube Ads, and conversion-focused landing pages.",
      url: "https://ppcstar.co.uk",
      provider: { "@id": "https://ppcstar.co.uk/#organization" },
      areaServed: { "@type": "Country", name: "United Kingdom" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "PPC Advertising Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Google Ads Management" },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Meta Ads Management" },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "YouTube Advertising" },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Landing Page Optimisation",
            },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Conversion Tracking" },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Retargeting Campaigns" },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://ppcstar.co.uk/#website",
      url: "https://ppcstar.co.uk",
      name: "PPC STAR",
      publisher: { "@id": "https://ppcstar.co.uk/#organization" },
    },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "PPC STAR — Scale Smarter. Grow Faster. | PPC & Google Ads Agency",
    template: "%s | PPC STAR",
  },
  description:
    "PPC STAR is a premium PPC advertising agency helping ambitious businesses generate qualified leads and profitable growth through Google Ads, Meta Ads, and conversion-focused landing pages.",
  keywords: [
    "PPC Agency",
    "Google Ads Agency",
    "PPC Management",
    "Google Ads Management",
    "Meta Ads Agency",
    "Lead Generation Agency",
    "Facebook Ads Agency",
    "Pay Per Click Agency",
    "Digital Advertising Agency",
    "Conversion Rate Optimisation",
    "Landing Page Optimisation",
  ],
  authors: [{ name: "PPC STAR" }],
  creator: "PPC STAR",
  publisher: "PPC STAR",
  metadataBase: new URL("https://ppcstar.co.uk"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "PPC STAR — Scale Smarter. Grow Faster.",
    description:
      "Premium PPC advertising agency. Google Ads, Meta Ads, and conversion optimisation for ambitious businesses.",
    type: "website",
    url: "https://ppcstar.co.uk",
    siteName: "PPC STAR",
    locale: "en_GB",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PPC STAR — Scale Smarter. Grow Faster.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PPC STAR — Scale Smarter. Grow Faster.",
    description:
      "Premium PPC advertising agency. Google Ads, Meta Ads, and conversion optimisation.",
    images: ["/og-image.png"],
    creator: "@ppcstar",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-white text-navy antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
