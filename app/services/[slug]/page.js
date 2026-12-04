import { notFound } from "next/navigation";
import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import ContactHero from "@/components/sections/ContactHero";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { getServicePage, getServicePages } from "@/lib/api/content";
import { site } from "@/config/site";

const serviceImages = {
  "tax-preparation": "/images/clarivo-tax-calculator.jpg",
  bookkeeping: "/images/clarivo-bookkeeper.jpg",
  "business-accounting": "/images/clarivo-industry-startup.jpg",
  "payroll-support": "/images/clarivo-payroll-specialist.jpg",
};

const serviceSummaries = {
  "tax-preparation": "Thoughtful federal and state tax return preparation for individuals, freelancers, self-employed professionals, and eligible small businesses.",
  bookkeeping: "Small business bookkeeping support for monthly records, bank reconciliations, QuickBooks Online, catch-up books, and clear financial reports.",
  "business-accounting": "Small business accounting support for general ledger maintenance, account reconciliation, income and expense tracking, and clear financial reports.",
  "payroll-support": "Payroll bookkeeping support for small businesses, including payroll expense tracking, reconciliation, reporting, and organized records.",
};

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
  const service = await getServicePage(slug);
  if (!service) notFound();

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

  return (
    <SiteLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
      <div className="service-detail-page">
        <section className="service-detail-hero">
          <div className="container">
            <div className="service-detail-hero__top">
              <div className="service-detail-hero__copy">
                <p className="service-detail-hero__eyebrow">Service</p>
                <h1 className="page-title">{service.name}</h1>
                <p className="service-detail-hero__summary">{serviceSummaries[service.slug] || service.intro}</p>
              </div>
              <aside className="service-detail-price">
                <p className="service-detail-price__label">Pricing</p>
                <h2>Let’s discuss your needs</h2>
                <p>We’ll explain the service scope and pricing before work begins.</p>
                <Link href="/contact-us">Book a consultation <ArrowIcon /></Link>
              </aside>
            </div>
            <div className="service-detail-hero__image-wrap">
              <OptimizedImage
                alt={service.name}
                className="service-detail-hero__image"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1200px"
                src={serviceImages[service.slug] || "/images/clarivo-tax-advisor.jpg"}
              />
            </div>
            <div className="service-detail-content">
              {service.intro && <div className="service-detail-content__intro"><p>{service.intro}</p>{service.introContinuation && <p>{service.introContinuation}</p>}</div>}
              {service.sections.map((section) => {
                const hasDetailedItems = section.items?.some((item) => typeof item === "object");
                const ItemList = section.ordered ? "ol" : "ul";

                return (
                  <article className={`service-detail-content__section${section.ordered ? " service-detail-content__section--ordered" : ""}`} key={section.title}>
                    <h2>{section.title}</h2>
                    {section.text && <p>{section.text}</p>}
                    {section.items?.length > 0 && (hasDetailedItems ? (
                      <ItemList className={`service-detail-content__list${section.ordered ? " service-detail-content__list--ordered" : ""}`}>
                        {section.items.map((item) => (
                          <li key={item.title}><strong>{item.title}</strong><span>{item.detail}</span></li>
                        ))}
                      </ItemList>
                    ) : <p>{section.items.join(", ")}.</p>)}
                  </article>
                );
              })}
              <Link className="service-detail-back" href="/services"><ArrowIcon className="h-5 w-5 rotate-180" /> All services</Link>
            </div>
          </div>
        </section>
      </div>
      <ContactHero />
    </SiteLayout>
  );
}
