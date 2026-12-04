import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import ContactHero from "@/components/sections/ContactHero";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { site } from "@/config/site";
import { getHomeContent, getServicePages } from "@/lib/api/content";
import { buildBreadcrumbSchema, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

const serviceImages = {
  "tax-preparation": "/images/clarivo-tax-calculator.jpg",
  bookkeeping: "/images/clarivo-bookkeeper.jpg",
  "business-accounting": "/images/clarivo-industry-startup.jpg",
  "payroll-support": "/images/clarivo-payroll-specialist.jpg",
};

const serviceSummaries = {
  "tax-preparation":
    "Tax return preparation and e-filing for individuals, self-employed professionals, and eligible businesses.",
  bookkeeping:
    "Monthly bookkeeping, bank reconciliation, QuickBooks Online support, catch-up bookkeeping, and financial reporting for small businesses.",
  "business-accounting":
    "General ledger maintenance, account reconciliation, income and expense tracking, and clear financial reports for small businesses.",
  "payroll-support":
    "Payroll bookkeeping support for small businesses, including expense tracking, reconciliation, reporting, and organized payroll records.",
};

export async function generateMetadata() {
  const { homeCopy } = await getHomeContent();
  const copy = homeCopy.serviceIndex;
  return buildPageMetadata({
    absoluteTitle: copy.metaTitle,
    description: copy.metaDescription,
    path: "/services",
    keywords: [
      "tax preparation services",
      "IRS e-filing services",
      "small business bookkeeping services",
      "monthly bookkeeping services",
      "catch-up bookkeeping",
      "QuickBooks Online bookkeeping",
      "business accounting support",
      "payroll bookkeeping support",
      "Clarivo Accounting LLC services",
    ],
  });
}

export default async function ServicesPage() {
  const [{ homeCopy }, servicePages] = await Promise.all([getHomeContent(), getServicePages()]);
  const copy = homeCopy.serviceIndex;

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: copy.metaTitle,
    description: copy.metaDescription,
    url: `${site.domain}/services`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: servicePages.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: service.name,
        url: `${site.domain}/services/${service.slug}`,
      })),
    },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <section className="services-index section-dark">
        <div className="container services-index__container">
          <p className="services-index__eyebrow">Services</p>
          <h1 className="page-title services-index__title">
            Everything your business needs
            <span>from one accounting team</span>
          </h1>
          <p className="services-index__intro">
            Taxes, books, payroll, and accounting support, handled by one team. Start with one service and add support as your needs change.
          </p>

          <div className="services-index__grid">
            {servicePages.map((service) => (
              <Link
                aria-label={`${service.name}: ${copy.action}`}
                className="services-index__card"
                href={`/services/${service.slug}`}
                key={service.slug}
              >
                <div className="services-index__image-link">
                  <OptimizedImage
                    alt={`${service.name} by Clarivo Accounting LLC`}
                    className="services-index__image"
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 430px"
                    src={serviceImages[service.slug] || "/images/clarivo-tax-advisor.jpg"}
                  />
                </div>
                <div className="services-index__card-content">
                  <h2>{service.name}</h2>
                  <p>{serviceSummaries[service.slug] || service.description}</p>
                  <div className="services-index__card-footer">
                    <span>Pricing based on your needs</span>
                    <span className="services-index__card-cta">
                      {copy.action} <ArrowIcon />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ContactHero />
    </SiteLayout>
  );
}
