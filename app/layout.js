import "./globals.css";
import "lenis/dist/lenis.css";
import { site } from "@/config/site";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";

export const metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "Tax Preparation & Bookkeeping Services | Clarivo Accounting",
    template: "%s | Clarivo Accounting",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  category: "Accounting and tax services",
  referrer: "strict-origin-when-cross-origin",
  formatDetection: { email: false, address: false, telephone: false },
  keywords: [
    "Clarivo Accounting",
    "tax preparation services",
    "tax e-filing services",
    "bookkeeping services",
    "bookkeeping services for small businesses",
    "small business accounting support",
    "small business tax preparation",
    "payroll bookkeeping support",
    "individual tax return preparation",
    "freelancer tax preparation",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.domain,
    siteName: site.name,
    title: "Tax Preparation & Bookkeeping Services | Clarivo Accounting",
    description: site.description,
    images: [{ url: "/images/clarivo-hero.jpg", width: 1536, height: 1024, alt: "A tax advisor talking with a small business owner" }],
  },
  twitter: { card: "summary_large_image", title: "Tax Preparation & Bookkeeping Services | Clarivo Accounting", description: site.description, images: ["/images/clarivo-hero.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return <html lang="en"><head><link rel="preconnect" href="https://api.fontshare.com" /><link href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap" rel="stylesheet" /></head><body><SmoothScrollProvider>{children}</SmoothScrollProvider></body></html>;
}
