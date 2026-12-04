import { notFound } from "next/navigation";
import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import ContactHero from "@/components/sections/ContactHero";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { getGuidePages, getServicePage, getServicePages } from "@/lib/api/content";
import { site } from "@/config/site";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

const serviceImages = {
  "tax-preparation": "/images/clarivo-tax-calculator.jpg",
  bookkeeping: "/images/clarivo-bookkeeper.jpg",
  "business-accounting": "/images/clarivo-industry-startup.jpg",
  "payroll-support": "/images/clarivo-payroll-specialist.jpg",
};

const serviceSummaries = {
  "tax-preparation":
    "Thoughtful federal and state tax return preparation for individuals, freelancers, self-employed professionals, and eligible small businesses.",
  bookkeeping:
    "Small business bookkeeping support for monthly records, bank reconciliations, QuickBooks Online, catch-up books, and clear financial reports.",
  "business-accounting":
    "Small business accounting support for general ledger maintenance, account reconciliation, income and expense tracking, and clear financial reports.",
  "payroll-support":
    "Payroll bookkeeping support for small businesses, including payroll expense tracking, reconciliation, reporting, and organized records.",
};

export async function generateStaticParams() {
  const servicePages = await getServicePages();
  return servicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = await getServicePage(slug);
  if (!service) return {};
  const imagePath = serviceImages[service.slug] || "/images/clarivo-tax-advisor.jpg";
  return buildPageMetadata({
    absoluteTitle: service.metaTitle ?? service.title,
    description: service.description,
    path: `/services/${service.slug}`,
    keywords: service.keywords ?? [],
    image: {
      url: imagePath,
      width: 1536,
      height: 1024,
      alt: `${service.name} by ${site.name}`,
    },
  });
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const [service, guides] = await Promise.all([getServicePage(slug), getGuidePages()]);
  if (!service) notFound();

  const relatedGuides = guides.filter((guide) => guide.serviceSlug === service.slug);
  const faqSchema = buildFaqSchema(service.faq);
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: `${site.domain}/services/${service.slug}`,
    image: `${site.domain}${serviceImages[service.slug] || "/images/clarivo-tax-advisor.jpg"}`,
    serviceType: service.keyword,
    provider: { "@id": `${site.domain}/#accountingservice` },
    areaServed: { "@type": "Country", name: "United States" },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.name, path: `/services/${service.slug}` },
  ]);

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
        />
      )}
      <div className="service-detail-page">
        <section className="service-detail-hero">
          <div className="container">
            <div className="service-detail-hero__top">
              <div className="service-detail-hero__copy">
                <p className="service-detail-hero__eyebrow">Service</p>
                <h1 className="page-title">{service.name}</h1>
                <p className="service-detail-hero__summary">
                  {serviceSummaries[service.slug] || service.intro}
                </p>
              </div>
              <aside className="service-detail-price">
                <p className="service-detail-price__label">Pricing</p>
                <h2>Let’s discuss your needs</h2>
                <p>We’ll explain the service scope and pricing before work begins.</p>
                <Link href="/contact-us">
                  Book a consultation <ArrowIcon />
                </Link>
              </aside>
            </div>
            <div className="service-detail-hero__image-wrap">
              <OptimizedImage
                alt={`${service.name} from Clarivo Accounting LLC`}
                className="service-detail-hero__image"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1200px"
                src={serviceImages[service.slug] || "/images/clarivo-tax-advisor.jpg"}
              />
            </div>
            <div className="service-detail-content">
              {service.intro && (
                <div className="service-detail-content__intro">
                  <p>{service.intro}</p>
                  {service.introContinuation && <p>{service.introContinuation}</p>}
                </div>
              )}
              {service.sections.map((section) => {
                const hasDetailedItems = section.items?.some((item) => typeof item === "object");
                const ItemList = section.ordered ? "ol" : "ul";

                return (
                  <article
                    className={`service-detail-content__section${
                      section.ordered ? " service-detail-content__section--ordered" : ""
                    }`}
                    key={section.title}
                  >
                    <h2>{section.title}</h2>
                    {section.text && <p>{section.text}</p>}
                    {section.items?.length > 0 &&
                      (hasDetailedItems ? (
                        <ItemList
                          className={`service-detail-content__list${
                            section.ordered ? " service-detail-content__list--ordered" : ""
                          }`}
                        >
                          {section.items.map((item) => (
                            <li key={item.title}>
                              <strong>{item.title}</strong>
                              <span>{item.detail}</span>
                            </li>
                          ))}
                        </ItemList>
                      ) : (
                        <p>{section.items.join(", ")}.</p>
                      ))}
                  </article>
                );
              })}

              {service.faq?.length > 0 && (
                <article className="service-detail-content__section">
                  <h2>Frequently asked questions about {service.name.toLowerCase()}</h2>
                  <div className="faq-list mt-6">
                    {service.faq.map((item) => (
                      <details className="faq-item" key={item.question}>
                        <summary>
                          {item.question}
                          <span aria-hidden="true">+</span>
                        </summary>
                        <p>{item.answer}</p>
                      </details>
                    ))}
                  </div>
                </article>
              )}

              {(relatedGuides.length > 0 || service.resources?.length > 0) && (
                <article className="service-detail-content__section">
                  <h2>Helpful guides and official resources</h2>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {relatedGuides.map((guide) => (
                      <Link
                        className="guide-detail-back"
                        href={`/guides/${guide.slug}`}
                        key={guide.slug}
                      >
                        {guide.title} <ArrowIcon />
                      </Link>
                    ))}
                    {service.resources?.map((resource) => (
                      <a
                        className="guide-detail-back"
                        href={resource.url}
                        key={resource.url}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {resource.title} <ArrowIcon />
                      </a>
                    ))}
                  </div>
                </article>
              )}

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link className="service-detail-back" href="/services">
                  <ArrowIcon className="h-5 w-5 rotate-180" /> All services
                </Link>
                <Link className="service-detail-back" href="/pricing">
                  View pricing details <ArrowIcon />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
      <ContactHero />
    </SiteLayout>
  );
}
