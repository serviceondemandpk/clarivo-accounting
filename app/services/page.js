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
    "Federal and state tax return preparation and IRS e-filing for Form 1040, Schedule C, LLCs, Form 1065 partnerships, and S-Corporations.",
  "tax-planning":
    "Proactive US tax planning: LLC vs. S-Corp election modeling, quarterly estimated taxes, and year-end deduction timing.",
  bookkeeping:
    "Monthly bookkeeping for US small businesses and LLCs—transaction categorization, bank reconciliations, and monthly P&L and Balance Sheet reports.",
  "catch-up-bookkeeping":
    "Historical catch-up bookkeeping and backlog cleanup to reconcile behind-schedule accounts and prepare tax-ready financials.",
  "quickbooks-bookkeeping":
    "QuickBooks Online bookkeeping, bank feed cleanup, Chart of Accounts organization, and monthly QBO reconciliations.",
  "ecommerce-bookkeeping":
    "E-commerce & Shopify bookkeeping covering gross sales vs. net payouts, Stripe/PayPal/Amazon reconciliation, COGS, and sales tax tracking.",
  "business-accounting":
    "Outsourced business accounting for general ledger oversight, AP/AR tracking, month-end close, and comparative financial reporting.",
  "payroll-support":
    "Payroll bookkeeping and reconciliation connecting Gusto, ADP, Paychex, and QuickBooks Payroll summaries to your books.",
};

export async function generateMetadata() {
  const { homeCopy } = await getHomeContent();
  const copy = homeCopy.serviceIndex;
  return buildPageMetadata({
    absoluteTitle: copy.metaTitle,
    description: copy.metaDescription,
    path: "/services",
    keywords: [
      "small business accounting services",
      "online bookkeeping services",
      "small business tax preparation",
      "small business tax planning",
      "catch-up bookkeeping services",
      "QuickBooks Online bookkeeping",
      "Shopify ecommerce bookkeeping",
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
        name: service.heading || service.name,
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
            Small business accounting, bookkeeping,
            <span>and tax services in one place</span>
          </h1>
          <p className="services-index__intro">
            Remote bookkeeping, catch-up cleanup, QuickBooks Online support, e-commerce accounting, tax planning, and IRS e-filing for US individuals, freelancers, LLCs, and small businesses.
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
                    alt={`${service.heading || service.name} by Clarivo Accounting LLC`}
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
                    <span>Scope-based quote</span>
                    <span className="services-index__card-cta">
                      {copy.action} <ArrowIcon />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 grid gap-6 rounded-2xl border border-white/10 bg-[#151d19] p-6 sm:grid-cols-2 sm:p-8">
            <div>
              <h2 className="font-display text-xl font-medium text-paper">
                How our services fit together
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-mutedLight">
                Clean monthly bookkeeping in QuickBooks Online creates the reconciled records needed for general ledger accounting, quarterly tax planning, and accurate annual Schedule C, Form 1065, or Form 1120-S filings. Start with a one-time catch-up cleanup or ongoing monthly plan—and keep full ownership of your accounting software file.
              </p>
            </div>
            <div className="flex flex-col justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-medium text-paper">
                  Clear scope before work begins
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-mutedLight">
                  Every engagement begins with a review of your entity structure, account count, and monthly transaction volume. Review how our pricing works or explore plain-English guides for US business owners.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link className="guide-detail-back" href="/pricing">
                  Explore pricing factors <ArrowIcon />
                </Link>
                <Link className="guide-detail-back" href="/guides">
                  Browse owner guides <ArrowIcon />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ContactHero />
    </SiteLayout>
  );
}
