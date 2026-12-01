import { notFound } from "next/navigation";
import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { getHomeContent, getServicePage, getServicePages } from "@/lib/api/content";
import { site } from "@/config/site";

export async function generateStaticParams() {
  const servicePages = await getServicePages();
  return servicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = await getServicePage(slug);
  if (!service) return {};
  return {
    title: { absolute: service.metaTitle ?? service.title },
    description: service.description,
    keywords: service.keywords,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.metaTitle ?? service.title,
      description: service.description,
      url: `${site.domain}/services/${service.slug}`,
      images: [{ url: "/images/clarivo-hero.jpg", width: 1536, height: 1024, alt: "A tax advisor talking with a small business owner" }],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle ?? service.title,
      description: service.description,
      images: ["/images/clarivo-hero.jpg"],
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const [{ homeCopy }, service, allServices] = await Promise.all([getHomeContent(), getServicePage(slug), getServicePages()]);
  if (!service) notFound();
  const copy = homeCopy.serviceDetail;
  const relatedServices = allServices.filter((relatedService) => relatedService.slug !== service.slug);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: `${site.domain}/services/${service.slug}`,
    serviceType: service.keyword,
    provider: { "@id": `${site.domain}/#accountingservice`, "@type": "AccountingService", name: site.name, url: site.domain },
    areaServed: { "@type": "Country", name: "United States" },
  };
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.domain },
      { "@type": "ListItem", position: 2, name: "Services", item: `${site.domain}/services` },
      { "@type": "ListItem", position: 3, name: service.name, item: `${site.domain}/services/${service.slug}` },
    ],
  };

  return <SiteLayout>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
    <section className="bg-canvas py-section"><div className="container"><nav aria-label="Breadcrumb" className="mb-10 font-mono text-xs uppercase tracking-micro text-muted"><Link href="/">Home</Link><span className="mx-3 text-forest">/</span><Link href="/services">Services</Link><span className="mx-3 text-forest">/</span><span>{service.name}</span></nav><div className="max-w-4xl"><SectionHeading as="h1" eyebrow={copy.eyebrow} title={service.heading ?? service.name} description={service.intro} /><Link className="button button-dark mt-8" href="/contact">{copy.requestAction} <ArrowIcon /></Link></div></div></section>
    <section className="section-space bg-paper"><div className="container grid gap-12 lg:grid-cols-service-detail lg:gap-24"><div><p className="eyebrow">{copy.helpEyebrow}</p><h2 className="mt-5 font-display text-3xl tracking-tight text-ink">{copy.helpTitle}</h2></div><div className="divide-y divide-line">{service.sections.map((section) => <article className="py-7 first:pt-0" key={section.title}><h2 className="font-display text-2xl tracking-tight text-ink">{section.title}</h2>{section.text && <p className="mt-4 leading-relaxed text-muted">{section.text}</p>}{section.items && <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted">{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}</article>)}</div></div></section>
    <section className="section-space bg-canvas"><div className="container grid gap-12 lg:grid-cols-questions lg:gap-24"><SectionHeading eyebrow={copy.questionsEyebrow} title={copy.questionsTitle} description={copy.questionsDescription} /><div className="divide-y divide-line">{service.faq.map((faq) => <details className="faq-item faq-item--light" key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></div></section>
    <section className="section-space bg-paper"><div className="container"><h2 className="font-display text-3xl tracking-tight text-ink">Related tax and accounting services</h2><ul className="mt-6 grid gap-4 sm:grid-cols-2">{relatedServices.map((relatedService) => <li className="service-card" key={relatedService.slug}><Link className="font-display text-xl text-forest underline underline-offset-4" href={`/services/${relatedService.slug}`}>{relatedService.name}</Link><p className="mt-3 leading-relaxed text-muted">{relatedService.description}</p></li>)}</ul></div></section>
    <section className="section-space bg-paper"><div className="container"><h2 className="font-display text-3xl tracking-tight text-ink">Official IRS resources</h2><ul className="mt-6 grid gap-4 sm:grid-cols-2">{service.resources.map((resource) => <li key={resource.url}><a className="font-medium text-forest underline underline-offset-4" href={resource.url} rel="noopener noreferrer" target="_blank">{resource.title}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul></div></section>
    <section className="bg-forestDeep py-section-sm text-paper"><div className="container flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center"><div><p className="eyebrow text-mint">{copy.closingEyebrow}</p><h2 className="mt-4 font-display text-3xl tracking-tight">{copy.closingTitle}</h2></div><Link className="button rounded-pill bg-mint text-forestDeep hover:bg-paper" href="/contact">{copy.requestAction} <ArrowIcon /></Link></div></section>
  </SiteLayout>;
}
