import "./globals.css";
import "lenis/dist/lenis.css";
import { site } from "@/config/site";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";

export const metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "Clarivo Accounting | Tax Preparation & Bookkeeping",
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
    "tax preparation Sheridan Wyoming",
    "small business accounting services",
    "small business accounting",
    "small business tax preparation",
    "bookkeeping services",
    "small business bookkeeping",
    "tax planning for small businesses",
    "payroll tax compliance",
    "individual tax return preparation",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.domain,
    siteName: site.name,
    title: "Clarivo Accounting | Tax Preparation & Bookkeeping",
    description: site.description,
    images: [{ url: "/images/clarivo-hero.jpg", width: 1536, height: 1024, alt: "A tax advisor talking with a small business owner" }],
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, images: ["/images/clarivo-hero.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return <html lang="en"><head><link rel="preconnect" href="https://api.fontshare.com" /><link href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap" rel="stylesheet" /></head><body><SmoothScrollProvider>{children}</SmoothScrollProvider></body></html>;
}
