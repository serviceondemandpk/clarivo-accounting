import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import Services from "@/components/sections/Services";
import Industries from "@/components/sections/Industries";
import AnnualPlan from "@/components/sections/AnnualPlan";
import ClientNotes from "@/components/sections/ClientNotes";
import Plans from "@/components/sections/Plans";
import FAQs from "@/components/sections/FAQs";
import Guides from "@/components/sections/Guides";
import ContactHero from "@/components/sections/ContactHero";
import { StaticSiteLayout } from "@/components/layout/SiteLayout";
import { site } from "@/config/site";
import { getHomeContent, getServicePages } from "@/lib/api/content";
import { mockHomeContent, servicePages as mockServicePages } from "@/data/mock";
import { buildFaqSchema, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  absoluteTitle: "Tax Preparation & Bookkeeping Services | Clarivo Accounting",
  description:
    "Federal & state tax preparation, IRS e-filing, monthly bookkeeping, QuickBooks Online, and small business accounting across the U.S. Book a free call.",
  path: "/",
  keywords: [
    "Clarivo Accounting LLC",
    "tax preparation services",
    "tax e-filing services",
    "IRS e-file tax preparation",
    "small business bookkeeping services",
    "monthly bookkeeping services",
    "QuickBooks Online bookkeeping",
    "catch-up bookkeeping",
    "small business accounting support",
    "individual tax return preparation",
    "Form 1040 tax preparation",
    "freelancer 1099 tax preparation",
    "self-employed tax preparation",
    "LLC and S-Corp tax return preparation",
    "payroll bookkeeping support",
    "Sheridan Wyoming accounting firm",
  ],
});

export default function HomePage() {
  if (process.env.CONTENT_API_URL) return <CmsHomePage />;
  return <HomeContent content={mockHomeContent} servicePages={mockServicePages} />;
}

async function CmsHomePage() {
  const [content, servicePages] = await Promise.all([getHomeContent(), getServicePages()]);
  return <HomeContent content={content} servicePages={servicePages} />;
}

function HomeContent({ content, servicePages }) {
  const { homeCopy } = content;
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${site.domain}/#webpage`,
    url: site.domain,
    name: "Tax Preparation, IRS E-Filing & Bookkeeping Services | Clarivo Accounting LLC",
    description: site.description,
    isPartOf: { "@id": `${site.domain}/#website` },
    about: { "@id": `${site.domain}/#accountingservice` },
    inLanguage: "en-US",
  };
  const faqSchema = buildFaqSchema(content.faqs);

  return (
    <StaticSiteLayout
      footerCopy={homeCopy.footer}
      footerServices={servicePages.map(({ name, slug }) => ({ title: name, slug }))}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(webPageSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
        />
      )}
      <Hero copy={homeCopy.hero} slides={content.heroSlides} />
      <TrustStrip copy={homeCopy.trustStrip} tools={content.businessTools} />
      <Services copy={homeCopy.services} services={content.services} />
      <Industries copy={homeCopy.industries} industries={content.industries} />
      <AnnualPlan copy={homeCopy.annual} milestones={content.milestones} />
      <ClientNotes copy={homeCopy.clientNotes} principles={content.accountingPrinciples} />
      <Plans copy={homeCopy.plans} plans={content.servicePlans} />
      <FAQs copy={homeCopy.faqs} faqs={content.faqs} />
      <Guides copy={homeCopy.guides} guides={content.guides} />
      <ContactHero />
    </StaticSiteLayout>
  );
}
