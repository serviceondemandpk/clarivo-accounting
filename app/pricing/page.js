import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import ContactHero from "@/components/sections/ContactHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { site } from "@/config/site";
import { buildBreadcrumbSchema, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  absoluteTitle: "Tax Preparation & Bookkeeping Pricing | Clarivo Accounting",
  description:
    "Transparent, scope-based pricing for individual & business tax returns, monthly bookkeeping, and catch-up bookkeeping. Request a custom quote today.",
  path: "/pricing",
  keywords: [
    "tax preparation pricing",
    "bookkeeping pricing for small business",
    "monthly bookkeeping cost",
    "catch-up bookkeeping pricing",
    "individual tax return quote",
    "LLC S-Corp tax preparation quote",
    "Clarivo Accounting LLC pricing",
  ],
});

const pricingOptions = [
  {
    title: "Individual Tax Preparation",
    description:
      "Pricing depends on the tax return type (Form 1040, Schedule C), income sources, state filings, and documentation complexity.",
    action: "Request an Individual Tax Quote",
    serviceHref: "/services/tax-preparation",
    serviceLabel: "Explore Tax Preparation",
  },
  {
    title: "Business Tax Preparation",
    description:
      "Business tax preparation pricing depends on entity classification (LLC, Partnership, S-Corp), business activity, reporting requirements, and return complexity.",
    action: "Request a Business Tax Quote",
    serviceHref: "/services/tax-preparation",
    serviceLabel: "Explore Business Tax Filing",
  },
  {
    title: "Monthly Bookkeeping",
    description:
      "Monthly bookkeeping packages are based on transaction volume, number of bank and credit card accounts, QuickBooks Online workflow, and required reporting.",
    action: "Request a Monthly Bookkeeping Quote",
    serviceHref: "/services/bookkeeping",
    serviceLabel: "Explore Bookkeeping Services",
  },
  {
    title: "Catch-Up Bookkeeping",
    description:
      "Catch-up bookkeeping and cleanup pricing depends on the number of months involved, account count, and the condition of existing records.",
    action: "Request a Catch-Up Bookkeeping Quote",
    serviceHref: "/services/bookkeeping",
    serviceLabel: "Explore Catch-Up Bookkeeping",
  },
  {
    title: "Custom Accounting & Payroll Support",
    description:
      "Contact us to discuss ongoing business accounting, financial statements, or payroll bookkeeping support tailored to your business requirements.",
    action: "Contact Us for Pricing",
    serviceHref: "/services/business-accounting",
    serviceLabel: "Explore Business Accounting",
  },
];

export default function PricingPage() {
  const pricingSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Tax Preparation & Bookkeeping Pricing",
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

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(pricingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <section className="bg-canvas py-section">
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrow="Pricing"
            title="Transparent pricing for tax and bookkeeping services."
            description="Every individual and business has different financial and reporting requirements. Our pricing depends on the type of service, complexity, transaction volume, and documentation involved."
          />
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {pricingOptions.map((option) => (
              <article className="service-card" key={option.title}>
                <h2 className="font-display text-2xl text-ink">{option.title}</h2>
                <p className="mt-4 leading-relaxed text-muted">{option.description}</p>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <Link
                    className="inline-flex font-medium text-forest underline underline-offset-4"
                    href="/contact-us"
                  >
                    {option.action}
                  </Link>
                  <Link
                    className="inline-flex text-sm font-medium text-muted underline underline-offset-4 hover:text-ink"
                    href={option.serviceHref}
                  >
                    {option.serviceLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactHero />
    </SiteLayout>
  );
}
