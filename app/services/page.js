import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { servicePages } from "@/data/servicePages";

export const metadata = {
  title: "Tax & Accounting Services for Individuals and Small Businesses",
  description: "Explore Clarivo Accounting services, including tax preparation, bookkeeping, tax planning, and payroll tax compliance for U.S. individuals and businesses.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: "/services",
    title: "Tax & Accounting Services | Clarivo Accounting",
    description: "Explore tax preparation, bookkeeping, tax planning, and payroll support for individuals and small businesses.",
    images: [{ url: "/images/clarivo-hero.jpg", width: 1536, height: 1024, alt: "A tax advisor talking with a small business owner" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tax & Accounting Services | Clarivo Accounting",
    description: "Explore tax preparation, bookkeeping, tax planning, and payroll support for individuals and small businesses.",
    images: ["/images/clarivo-hero.jpg"],
  },
};

export default function ServicesPage() {
  return <SiteLayout><section className="bg-canvas py-section"><div className="container"><SectionHeading as="h1" eyebrow="Clarivo services" title="Tax and accounting support, in one place." description="Choose the service you need today. We will learn about your situation and help you plan a clear next step." /><div className="mt-14 grid gap-4 md:grid-cols-2">{servicePages.map((service, index) => <article className="service-card" key={service.slug}><span className="font-mono text-xs tracking-eyebrow text-forest">0{index + 1} / SERVICE</span><h2 className="mt-8 font-display text-subheading text-ink">{service.name}</h2><p className="mt-4 leading-relaxed text-muted">{service.intro}</p><Link className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-forest" href={`/services/${service.slug}`}>Learn more <ArrowIcon /></Link></article>)}</div></div></section></SiteLayout>;
}
