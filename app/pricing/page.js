import Link from "next/link";
import FAQs from "@/components/sections/FAQs";
import ContactHero from "@/components/sections/ContactHero";
import Plans from "@/components/sections/Plans";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { StaticSiteLayout } from "@/components/layout/SiteLayout";
import { site } from "@/config/site";
import { getHomeContent, getServicePages } from "@/lib/api/content";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  absoluteTitle: "Bookkeeping & Tax Preparation Pricing | Clarivo Accounting",
  description:
    "Scope-based pricing for US monthly bookkeeping, QuickBooks cleanup, catch-up books, tax planning, and LLC/S-Corp tax preparation. Request a custom quote.",
  path: "/pricing",
  keywords: [
    "small business bookkeeping pricing",
    "monthly bookkeeping cost",
    "catch-up bookkeeping pricing",
    "QuickBooks cleanup cost",
    "tax preparation pricing",
    "LLC S-Corp tax preparation quote",
    "Clarivo Accounting LLC pricing",
  ],
});

const pricingOptions = [
  {
    title: "Monthly Bookkeeping",
    scopeDrivers: "Transaction volume, bank/credit card account count, and cash vs. accrual reporting",
    description:
      "Ongoing monthly categorization, bank and credit card reconciliations, equity/owner-draw tracking, and monthly Profit & Loss and Balance Sheet statements inside your own QuickBooks Online file.",
    action: "Request a Monthly Bookkeeping Quote",
    serviceHref: "/services/bookkeeping",
    serviceLabel: "Explore Monthly Bookkeeping",
  },
  {
    title: "Catch-Up & QuickBooks Cleanup",
    scopeDrivers: "Months behind, number of accounts, and file condition",
    description:
      "One-time project scoping to reconcile prior months or years, fix duplicate bank imports, clear Undeposited Funds, and produce tax-ready financial statements.",
    action: "Request a Catch-Up Quote",
    serviceHref: "/services/catch-up-bookkeeping",
    serviceLabel: "Explore Catch-Up Bookkeeping",
  },
  {
    title: "E-Commerce & Shopify Bookkeeping",
    scopeDrivers: "Sales channels, payment gateways, and order/inventory volume",
    description:
      "Specialized reconciliation for Shopify, Amazon, Stripe, and PayPal—separating gross sales, processor fees, refunds, COGS records, and collected sales tax liabilities.",
    action: "Request an E-Commerce Quote",
    serviceHref: "/services/ecommerce-bookkeeping",
    serviceLabel: "Explore E-Commerce Bookkeeping",
  },
  {
    title: "Small Business & Individual Tax Preparation",
    scopeDrivers: "Entity form (1040, Schedule C, 1065, 1120-S), state count, and schedules",
    description:
      "Federal and state tax return preparation and IRS e-filing for individuals, freelancers, single-member LLCs, partnerships, and S-Corporations.",
    action: "Request a Tax Preparation Quote",
    serviceHref: "/services/tax-preparation",
    serviceLabel: "Explore Tax Preparation",
  },
  {
    title: "Small Business Tax Planning",
    scopeDrivers: "Entity complexity, quarterly review cadence, and multi-state considerations",
    description:
      "Forward-looking quarterly estimated tax projections, LLC vs. S-Corp election modeling (Form 2553), and year-end strategy connected to your current books.",
    action: "Request a Tax Planning Quote",
    serviceHref: "/services/tax-planning",
    serviceLabel: "Explore Tax Planning",
  },
  {
    title: "Business Accounting & Payroll Support",
    scopeDrivers: "AP/AR workload, payroll run frequency, and reporting cadence",
    description:
      "General ledger close, accounts payable/receivable tracking, and payroll bookkeeping reconciliations connecting Gusto, ADP, Paychex, or QuickBooks Payroll reports.",
    action: "Contact Us for Pricing",
    serviceHref: "/services/business-accounting",
    serviceLabel: "Explore Business Accounting",
  },
];

const pricingFaqs = [
  {
    question: "How much does monthly bookkeeping typically cost for a small business?",
    answer:
      "Monthly bookkeeping fees depend on your monthly transaction volume, number of connected bank, credit card, and payment processor accounts, and reporting requirements. After reviewing your records on a quick call, we provide a confirmed written scope and monthly quote before work begins.",
  },
  {
    question: "How is tax preparation pricing determined?",
    answer:
      "Tax preparation quotes reflect your filing form (Form 1040, Schedule C, Form 1065 partnership, or Form 1120-S S-Corp), number of state returns, income sources, and whether your books are already reconciled.",
  },
  {
    question: "Can you help with overdue or disorganized QuickBooks files?",
    answer:
      "Yes. Catch-up bookkeeping and QuickBooks cleanup are scoped as a transparent one-time project based on how many months need attention and the condition of your accounts.",
  },
  {
    question: "Are there hidden fees or long-term proprietary software lock-ins?",
    answer:
      "No. You review and approve your exact scope and fee in writing before any engagement starts, and your books remain inside QuickBooks Online under your own subscription.",
  },
];

export default async function PricingPage() {
  const [content, servicePages] = await Promise.all([
    getHomeContent(),
    getServicePages(),
  ]);
  const { homeCopy } = content;
  const pricingSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Bookkeeping & Tax Preparation Pricing",
    description: metadata.description,
    url: `${site.domain}/pricing`,
    mainEntity: {
      "@type": "OfferCatalog",
      name: "Clarivo Accounting LLC Service Pricing Options",
      itemListElement: pricingOptions.map((option, index) => ({
        "@type": "Offer",
        position: index + 1,
        name: option.title,
        description: option.description,
        url: `${site.domain}${option.serviceHref}`,
        offeredBy: { "@id": `${site.domain}/#accountingservice` },
      })),
    },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Pricing", path: "/pricing" },
  ]);
  const faqSchema = buildFaqSchema(pricingFaqs);
  const planCopy = {
    ...homeCopy.plans,
    title: ["Clear scope pricing.", "Built around your business."],
    description:
      "Every quote reflects your entity structure, account count, and monthly transaction volume. We confirm exact scope and fees in writing before work begins.",
  };
  const faqCopy = {
    ...homeCopy.faqs,
    title: ["Questions about", "pricing & scope"],
    description:
      "Learn what goes into a quote for monthly bookkeeping, catch-up cleanup, tax planning, and tax preparation.",
    prompt: "Need help choosing a service?",
    action: "Talk to our team",
  };

  return (
    <StaticSiteLayout
      footerCopy={homeCopy.footer}
      footerServices={servicePages.map(({ name, slug }) => ({ title: name, slug }))}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(pricingSchema) }}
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
      <Plans
        className="pricing-page__plans"
        copy={planCopy}
        headingAs="h1"
        plans={content.servicePlans}
      />

      <section className="section-dark pb-16 pt-4">
        <div className="container">
          <div className="max-w-3xl">
            <p className="eyebrow text-mint">What determines your quote</p>
            <h2 className="section-title mt-4 font-display text-paper">
              Scope breakdown by service
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              Instead of forcing every small business into an inflated software bundle, we scope each service around your actual workload. Read our{" "}
              <Link className="text-mint underline underline-offset-4" href="/guides/small-business-bookkeeping-costs-guide">
                US small business bookkeeping cost guide
              </Link>{" "}
              or review each service option below.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pricingOptions.map((option) => (
              <article
                className="flex flex-col rounded-card border border-surfaceBorder bg-surface p-6"
                key={option.title}
              >
                <h3 className="font-display text-lg font-medium text-paper">
                  {option.title}
                </h3>
                <p className="mt-2 font-mono text-[.7rem] uppercase tracking-wider text-mint">
                  {option.scopeDrivers}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {option.description}
                </p>
                <div className="mt-auto flex flex-col gap-2.5 pt-6">
                  <Link className="button button-primary w-fit text-xs" href="/contact-us">
                    {option.action} <ArrowIcon />
                  </Link>
                  <Link
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-mint hover:underline"
                    href={option.serviceHref}
                  >
                    {option.serviceLabel} <ArrowIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FAQs copy={faqCopy} faqs={pricingFaqs} />
      <div id="contact">
        <ContactHero compact />
      </div>
    </StaticSiteLayout>
  );
}
