import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import ContactHero from "@/components/sections/ContactHero";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { site } from "@/config/site";
import { buildBreadcrumbSchema, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

const serviceAreas = [
  {
    number: "01",
    title: "Tax preparation & e-filing",
    description:
      "Form 1040, Schedule C, LLC, Form 1065 partnership, and Form 1120-S tax preparation with federal and state IRS e-filing.",
    href: "/services/tax-preparation",
  },
  {
    number: "02",
    title: "Monthly & catch-up bookkeeping",
    description:
      "Ongoing monthly bookkeeping, historical cleanup, QuickBooks Online support, and Shopify/e-commerce reconciliation.",
    href: "/services/bookkeeping",
  },
  {
    number: "03",
    title: "Tax planning & accounting",
    description:
      "Proactive small business tax planning, general ledger close, AP/AR tracking, and management financial reporting.",
    href: "/services/tax-planning",
  },
  {
    number: "04",
    title: "Payroll record support",
    description:
      "Payroll bookkeeping and reconciliation connecting Gusto, ADP, Paychex, and QuickBooks Payroll summaries to your books.",
    href: "/services/payroll-support",
  },
];

const clientTypes = [
  {
    title: "Individuals & families",
    description:
      "Individual tax return preparation support shaped around your filing requirements, income documents, and personal tax situation.",
    image: "/images/clarivo-tax-advisor.jpg",
    alt: "Professional reviewing tax documents with a client",
  },
  {
    title: "Freelancers & self-employed professionals",
    description:
      "Schedule C and 1099 tax preparation with organized bookkeeping for quarterly estimated taxes and business expenses.",
    image: "/images/clarivo-industry-creative.jpg",
    alt: "Freelancer working at a computer in a creative workspace",
  },
  {
    title: "LLCs, e-commerce & small businesses",
    description:
      "Monthly QuickBooks Online bookkeeping, catch-up cleanup, e-commerce payout reconciliation, tax planning, and business filings.",
    image: "/images/clarivo-industry-startup.jpg",
    alt: "Small business owners collaborating around a laptop",
  },
];

const approach = [
  {
    title: "Client-owned accounting records",
    description:
      "We work in standard software such as QuickBooks Online so your company retains direct ownership and portability of every transaction and statement.",
  },
  {
    title: "Written scope before work starts",
    description:
      "Before any engagement begins, we confirm the exact deliverables, accounts covered, timeline, and fee in plain English.",
  },
  {
    title: "Honest, transparent scope boundaries",
    description:
      "We clearly distinguish monthly bookkeeping, general ledger accounting, tax planning, tax preparation, and payroll bookkeeping—never bundling services you don't need.",
  },
];

export const metadata = buildPageMetadata({
  absoluteTitle: "About Clarivo Accounting LLC | US Bookkeeping & Tax Firm",
  description:
    "About Clarivo Accounting LLC in Sheridan, WY: remote US bookkeeping, QuickBooks Online cleanup, tax planning & IRS e-filing with transparent scope.",
  path: "/about",
  keywords: [
    "about Clarivo Accounting LLC",
    "Sheridan Wyoming accounting firm",
    "remote US bookkeeping firm",
    "small business tax preparation firm",
    "QuickBooks Online bookkeeping support",
  ],
});

export default function AboutPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Clarivo Accounting LLC",
    url: `${site.domain}/about`,
    description: metadata.description,
    mainEntity: { "@id": `${site.domain}/#accountingservice` },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <div className="about-page">
        <section className="about-hero">
          <div className="container">
            <p className="about-eyebrow">About Clarivo Accounting LLC</p>
            <h1 className="page-title about-hero__title">
              Remote US bookkeeping, tax preparation, and accounting support,
              <span>built around clarity and client ownership.</span>
            </h1>
            <p className="about-hero__intro">
              Clarivo Accounting LLC is registered in Sheridan, Wyoming (30 N Gould St Ste R, Sheridan, WY 82801) and serves individuals, freelancers, LLCs, e-commerce sellers, and small businesses remotely across the United States. Our work spans monthly QuickBooks Online bookkeeping, historical catch-up cleanup, small business tax planning, federal and state tax preparation, and payroll record reconciliation—always scoped and priced clearly before work begins.
            </p>

            <div className="about-service-grid" aria-label="Clarivo Accounting LLC services">
              {serviceAreas.map((service) => (
                <Link className="about-service-card" href={service.href} key={service.number}>
                  <span>{service.number}</span>
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>
                  <ArrowIcon className="about-service-card__arrow" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="about-audience">
          <div className="container">
            <p className="about-eyebrow">Who we support</p>
            <h2 className="section-title about-section-title">
              Bookkeeping, tax planning, and filing tailored to your entity
            </h2>
            <p className="about-section-intro">
              Individuals, independent contractors, single-member LLCs, and multi-member S-Corporations face different recordkeeping and IRS filing rules. Clarivo Accounting LLC aligns your day-to-day books with your year-end tax requirements so nothing falls through the cracks.
            </p>
            <div className="about-audience-grid">
              {clientTypes.map((client) => (
                <article className="about-audience-card" key={client.title}>
                  <div className="about-audience-card__image">
                    <OptimizedImage
                      alt={client.alt}
                      fill
                      sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 400px"
                      src={client.image}
                    />
                  </div>
                  <div className="about-audience-card__copy">
                    <h3>{client.title}</h3>
                    <p>{client.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-approach !p-4">
          <div className="container">
            <p className="about-eyebrow">How we work</p>
            <h2 className="section-title about-section-title">
              Client-owned books. Transparent scope. No surprises.
            </h2>
            <p className="about-section-intro">
              Every engagement starts with a discovery conversation to review your existing records, explain required documents, and confirm scope and pricing in writing. We do not use public website forms as document portals, and we confirm specialized compliance boundaries upfront.
            </p>
            <div className="about-approach-grid">
              {approach.map((item, index) => (
                <article className="about-approach-card" key={item.title}>
                  <span>0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
            <div className="about-services-link">
              <p>Compare our services, pricing structure, and plain-English guides for US business owners:</p>
              <div className="flex flex-wrap gap-4">
                <Link href="/services">
                  Explore all services <ArrowIcon />
                </Link>
                <Link href="/pricing">
                  View pricing details <ArrowIcon />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
      <ContactHero headingAs="h2" />
    </SiteLayout>
  );
}
