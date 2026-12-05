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
  "tax-planning": "/images/clarivo-tax-advisor.jpg",
  bookkeeping: "/images/clarivo-bookkeeper.jpg",
  "catch-up-bookkeeping": "/images/clarivo-bookkeeper.jpg",
  "quickbooks-bookkeeping": "/images/clarivo-industry-creative.jpg",
  "ecommerce-bookkeeping": "/images/clarivo-industry-ecommerce.jpg",
  "business-accounting": "/images/clarivo-industry-startup.jpg",
  "payroll-support": "/images/clarivo-payroll-specialist.jpg",
};

const serviceSummaries = {
  "tax-preparation":
    "Federal and state tax return preparation and IRS e-filing for Form 1040, Schedule C, LLCs, Form 1065 partnerships, and Form 1120-S S-Corporations.",
  "tax-planning":
    "Proactive US tax planning for small businesses and LLCs: S-Corp election modeling, quarterly estimated tax projections, and year-end strategy.",
  bookkeeping:
    "Ongoing monthly bookkeeping for US small businesses and LLCs—transaction categorization, statement reconciliations, and clear P&L and Balance Sheet reports.",
  "catch-up-bookkeeping":
    "Structured catch-up bookkeeping and historical cleanup to bring behind-schedule accounts current and deliver tax-ready financial statements.",
  "quickbooks-bookkeeping":
    "QuickBooks Online bookkeeping, diagnostic file cleanup, Chart of Accounts setup, and monthly reconciliations inside your own QBO account.",
  "ecommerce-bookkeeping":
    "E-commerce and Shopify bookkeeping built around gross sales vs. net payouts, Stripe/PayPal/Amazon reconciliation, COGS, and sales tax tracking.",
  "business-accounting":
    "Outsourced business accounting focused on general ledger accuracy, AP/AR tracking, month-end close, and comparative financial reporting.",
  "payroll-support":
    "Payroll bookkeeping and reconciliation support connecting Gusto, ADP, Paychex, and QuickBooks Payroll summaries to your general ledger.",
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
      alt: `${service.heading || service.name} by ${site.name}`,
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
    name: service.heading || service.name,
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
                <h1 className="page-title">{service.heading || service.name}</h1>
                <p className="service-detail-hero__summary">
                  {serviceSummaries[service.slug] || service.intro}
                </p>
              </div>
              <aside className="service-detail-price">
                <p className="service-detail-price__label">Pricing</p>
                <p className="service-detail-price__heading">Let’s discuss your needs</p>
                <p>We’ll explain the service scope and pricing before work begins.</p>
                <Link href="/contact-us">
                  Book a consultation <ArrowIcon />
                </Link>
              </aside>
            </div>
            <div className="service-detail-hero__image-wrap">
              <OptimizedImage
                alt={`${service.heading || service.name} from Clarivo Accounting LLC`}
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

              {(relatedGuides.length > 0 || service.relatedServices?.length > 0 || service.resources?.length > 0) && (
                <article className="service-detail-content__section">
                  <h2>Related services, guides, and official resources</h2>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {service.relatedServices?.map((rel) => (
                      <Link
                        className="guide-detail-back"
                        href={`/services/${rel.slug}`}
                        key={rel.slug}
                      >
                        {rel.label} <ArrowIcon />
                      </Link>
                    ))}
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
