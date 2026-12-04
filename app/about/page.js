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
      "Individual, freelancer, self-employed, and eligible small business tax return preparation with federal and state e-filing support.",
    href: "/services/tax-preparation",
  },
  {
    number: "02",
    title: "Bookkeeping",
    description:
      "Monthly bookkeeping services, transaction categorization, bank and credit card reconciliation, and organized financial reporting.",
    href: "/services/bookkeeping",
  },
  {
    number: "03",
    title: "Business accounting",
    description:
      "Small business accounting support for general ledger maintenance, income and expense tracking, account review, and financial reports.",
    href: "/services/business-accounting",
  },
  {
    number: "04",
    title: "Payroll record support",
    description:
      "Payroll bookkeeping support for small businesses, including payroll expense tracking, reconciliation, and organized payroll records.",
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
      "Freelancer and self-employed tax preparation with practical support for organizing income, expense, and filing records.",
    image: "/images/clarivo-industry-creative.jpg",
    alt: "Freelancer working at a computer in a creative workspace",
  },
  {
    title: "Small businesses",
    description:
      "Small business bookkeeping, financial reporting, eligible business tax preparation, and payroll record support.",
    image: "/images/clarivo-industry-startup.jpg",
    alt: "Small business owners collaborating around a laptop",
  },
];

const approach = [
  {
    title: "Start with your needs",
    description:
      "We discuss your individual or business requirements and outline the records and information needed for the selected tax, bookkeeping, or accounting service.",
  },
  {
    title: "Agree on scope and pricing",
    description:
      "Before work begins, we confirm the agreed deliverables, service scope, pricing, and expected timeline for your request.",
  },
  {
    title: "Keep the work organized",
    description:
      "We keep records and next steps organized, communicate about open questions, and provide practical support throughout the agreed work.",
  },
];

export const metadata = buildPageMetadata({
  absoluteTitle: "About Clarivo Accounting LLC | Tax & Bookkeeping Firm",
  description:
    "Learn about Clarivo Accounting LLC in Sheridan, WY. We support U.S. individuals, freelancers, and small businesses with tax filing, bookkeeping, and accounting.",
  path: "/about",
  keywords: [
    "about Clarivo Accounting LLC",
    "tax preparation and bookkeeping firm Sheridan Wyoming",
    "individual tax preparation services",
    "freelancer tax preparation",
    "small business tax preparation",
    "monthly bookkeeping services",
    "small business accounting support",
    "federal and state tax e-filing",
    "payroll bookkeeping support",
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
              Tax and accounting support for individuals and business owners,
              <span>built around clarity, organization, and care.</span>
            </h1>
            <p className="about-hero__intro">
              Clarivo Accounting LLC is based in Sheridan, Wyoming, and supports individuals, freelancers, self-employed professionals, and small businesses across the United States. Our services include individual and eligible business tax preparation, federal and state e-filing support, monthly bookkeeping, financial reporting, business accounting, and payroll-related record support. We take time to understand your needs, explain what information is required, and confirm the service scope and pricing before work begins.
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
              Tax preparation, bookkeeping, and accounting for the way you work
            </h2>
            <p className="about-section-intro">
              Individuals, independent professionals, and small businesses have different tax filing and recordkeeping needs. Clarivo Accounting LLC helps organize the information relevant to your situation, from individual tax returns and self-employment income records to monthly business books and financial reports.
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
              Clear steps. Organized records. Practical support.
            </h2>
            <p className="about-section-intro">
              Whether you are preparing for tax season, looking for monthly bookkeeping services, or seeking help understanding business financial reports, we keep the process clear from the first conversation through the agreed work.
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
              <p>Looking for help with tax returns, bookkeeping, or small business accounting?</p>
              <Link href="/services">
                Explore Clarivo services <ArrowIcon />
              </Link>
            </div>
          </div>
        </section>
      </div>
      <ContactHero headingAs="h2" />
    </SiteLayout>
  );
}
