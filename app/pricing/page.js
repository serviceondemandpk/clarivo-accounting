import FAQs from "@/components/sections/FAQs";
import ContactHero from "@/components/sections/ContactHero";
import Plans from "@/components/sections/Plans";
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

const pricingFaqs = [
  {
    question: "How is tax preparation pricing determined?",
    answer:
      "Quotes depend on the return type, income sources, state filings, business activity, and the complexity of your records.",
  },
  {
    question: "What affects the cost of monthly bookkeeping?",
    answer:
      "We consider transaction volume, the number of financial accounts, your bookkeeping workflow, and the reports you need.",
  },
  {
    question: "Can you help with overdue or disorganized books?",
    answer:
      "Yes. Catch-up and cleanup work is scoped around how many months need attention, the number of accounts, and the condition of the records.",
  },
  {
    question: "Will I know the price before work begins?",
    answer:
      "Yes. We review your requirements and confirm the service scope and quote before starting the work.",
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
  const faqSchema = buildFaqSchema(pricingFaqs);
  const planCopy = {
    ...homeCopy.plans,
    title: ["Clear pricing.", "Built around your needs."],
    description:
      "Every quote reflects the service and records involved. We confirm the scope and fee before work begins.",
  };
  const faqCopy = {
    ...homeCopy.faqs,
    title: ["Questions about", "pricing"],
    description:
      "Learn what goes into a quote for tax preparation, bookkeeping, and accounting support.",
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
      <FAQs copy={faqCopy} faqs={pricingFaqs} />
      <div id="contact">
        <ContactHero compact />
      </div>
    </StaticSiteLayout>
  );
}
