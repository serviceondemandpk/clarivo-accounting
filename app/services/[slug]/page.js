import { notFound } from "next/navigation";
import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { servicePages } from "@/data/servicePages";
import { site } from "@/config/site";

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = servicePages.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
    keywords: service.keywords,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.title,
      description: service.description,
      url: `${site.domain}/services/${service.slug}`,
      images: [{ url: "/images/clarivo-hero.jpg", width: 1536, height: 1024, alt: "A tax advisor talking with a small business owner" }],
    },
    twitter: {
      card: "summary_large_image",
      title: service.title,
      description: service.description,
      images: ["/images/clarivo-hero.jpg"],
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = servicePages.find((item) => item.slug === slug);
  if (!service) notFound();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    serviceType: service.keyword,
    provider: { "@type": "AccountingService", name: site.name, url: site.domain },
    areaServed: { "@type": "Country", name: "United States" },
  };

  return <SiteLayout>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    <section className="bg-canvas py-section"><div className="container"><nav aria-label="Breadcrumb" className="mb-10 font-mono text-xs uppercase tracking-micro text-muted"><Link href="/">Home</Link><span className="mx-3 text-forest">/</span><Link href="/services">Services</Link><span className="mx-3 text-forest">/</span><span>{service.name}</span></nav><div className="max-w-4xl"><SectionHeading as="h1" eyebrow="Clarivo accounting service" title={service.name} description={service.intro} /><Link className="button button-dark mt-8" href="/#contact">Request a callback <ArrowIcon /></Link></div></div></section>
    <section className="section-space bg-paper"><div className="container grid gap-12 lg:grid-cols-service-detail lg:gap-24"><div><p className="eyebrow">How we can help</p><h2 className="mt-5 font-display text-3xl tracking-tight text-ink">Clear information. A thoughtful next step.</h2></div><div className="divide-y divide-line">{service.sections.map((section) => <article className="py-7 first:pt-0" key={section.title}><h2 className="font-display text-2xl tracking-tight text-ink">{section.title}</h2><p className="mt-4 leading-relaxed text-muted">{section.text}</p></article>)}</div></div></section>
    <section className="section-space bg-canvas"><div className="container grid gap-12 lg:grid-cols-questions lg:gap-24"><SectionHeading eyebrow="Questions about this service" title="Frequently asked questions." description="Every business is different. Contact us to talk through your specific needs." /><div className="divide-y divide-line">{service.faq.map((faq) => <details className="faq-item faq-item--light" key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></div></section>
    <section className="bg-forestDeep py-section-sm text-paper"><div className="container flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center"><div><p className="eyebrow text-mint">Talk with Clarivo</p><h2 className="mt-4 font-display text-3xl tracking-tight">Let's make the next step clear.</h2></div><Link className="button rounded-pill bg-mint text-forestDeep hover:bg-paper" href="/#contact">Request a callback <ArrowIcon /></Link></div></section>
  </SiteLayout>;
}
