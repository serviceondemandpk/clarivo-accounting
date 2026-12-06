import localFont from "next/font/local";
import "./globals.css";
import "lenis/dist/lenis.css";
import { site } from "@/config/site";
import { buildAccountingServiceSchema, serializeJsonLd } from "@/lib/seo";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";

const generalSans = localFont({
  src: [
    { path: "./fonts/general-sans-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/general-sans-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/general-sans-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/general-sans-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-general-sans",
  display: "swap",
});

const verification = {
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : {}),
  ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
    ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
    : {}),
};

export const metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "Tax Preparation & Bookkeeping Services | Clarivo Accounting LLC",
    template: "%s | Clarivo Accounting LLC",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.domain }],
  creator: site.name,
  publisher: site.name,
  category: "Accounting and tax services",
  referrer: "strict-origin-when-cross-origin",
  formatDetection: { email: false, address: false, telephone: false },
  keywords: [
    "Clarivo Accounting LLC",
    "tax preparation services",
    "tax e-filing services",
    "online tax preparation",
    "IRS e-file tax preparer",
    "bookkeeping services",
    "monthly bookkeeping services",
    "bookkeeping services for small businesses",
    "QuickBooks Online bookkeeping",
    "catch-up bookkeeping",
    "small business accounting support",
    "small business tax preparation",
    "LLC tax return preparation",
    "S-Corp tax return preparation",
    "Form 1040 tax preparation",
    "1099 freelancer tax preparation",
    "self-employed tax preparation",
    "payroll bookkeeping support",
    "Sheridan Wyoming accounting firm",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/images/icon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/images/icon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/images/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
    apple: [{ url: "/images/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  alternates: { canonical: "/" },
  ...(Object.keys(verification).length > 0 ? { verification } : {}),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.domain,
    siteName: site.name,
    title: "Tax Preparation & Bookkeeping Services | Clarivo Accounting LLC",
    description: site.description,
    images: [site.defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tax Preparation & Bookkeeping Services | Clarivo Accounting LLC",
    description: site.description,
    images: [site.defaultOgImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1210",
};

export default function RootLayout({ children }) {
  const globalSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.domain}/#website`,
        url: site.domain,
        name: site.name,
        alternateName: site.shortName,
        description: site.description,
        inLanguage: "en-US",
        publisher: { "@id": `${site.domain}/#accountingservice` },
      },
      buildAccountingServiceSchema({ includeCatalog: true }),
    ],
  };

  return (
    <html lang="en" className={`${generalSans.variable} ${generalSans.className}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(globalSchema) }}
        />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
