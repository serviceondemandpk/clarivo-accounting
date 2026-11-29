import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { getHomeContent, getServicePages } from "@/lib/api/content";

export async function generateMetadata() {
  const { homeCopy } = await getHomeContent();
  const copy = homeCopy.serviceIndex;
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: { canonical: "/services" },
    openGraph: { type: "website", url: "/services", title: `${copy.metaTitle} | Clarivo Accounting`, description: copy.metaDescription, images: [{ url: "/images/clarivo-hero.jpg", width: 1536, height: 1024, alt: "A tax advisor talking with a small business owner" }] },
    twitter: { card: "summary_large_image", title: `${copy.metaTitle} | Clarivo Accounting`, description: copy.metaDescription, images: ["/images/clarivo-hero.jpg"] },
  };
}

export default async function ServicesPage() {
  const [{ homeCopy }, servicePages] = await Promise.all([getHomeContent(), getServicePages()]);
  const copy = homeCopy.serviceIndex;
  return <SiteLayout><section className="bg-canvas py-section"><div className="container"><SectionHeading as="h1" eyebrow={copy.eyebrow} title={copy.title} description={copy.description} /><div className="mt-14 grid gap-4 md:grid-cols-2">{servicePages.map((service, index) => <article className="service-card" key={service.slug}><span className="font-mono text-xs tracking-eyebrow text-forest">0{index + 1} / {copy.cardLabel}</span><h2 className="mt-8 font-display text-subheading text-ink">{service.name}</h2><p className="mt-4 leading-relaxed text-muted">{service.intro}</p><Link className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-forest" href={`/services/${service.slug}`}>{copy.action} <ArrowIcon /></Link></article>)}</div></div></section></SiteLayout>;
}
