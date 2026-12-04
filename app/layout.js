import "./globals.css";
import "lenis/dist/lenis.css";
import { site } from "@/config/site";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";

export const metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "Tax Preparation & Bookkeeping Services | Clarivo Accounting LLC",
    template: "%s | Clarivo Accounting LLC",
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
    "Clarivo Accounting LLC",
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
    icon: [{ url: "/favicon.ico", type: "image/x-icon" }],
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.domain,
    siteName: site.name,
    title: "Tax Preparation & Bookkeeping Services | Clarivo Accounting LLC",
    description: site.description,
    images: [{ url: "/images/clarivo-hero.jpg", width: 1536, height: 1024, alt: "A tax advisor talking with a small business owner" }],
  },
  twitter: { card: "summary_large_image", title: "Tax Preparation & Bookkeeping Services | Clarivo Accounting LLC", description: site.description, images: ["/images/clarivo-hero.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return <html lang="en"><body><SmoothScrollProvider>{children}</SmoothScrollProvider></body></html>;
}
