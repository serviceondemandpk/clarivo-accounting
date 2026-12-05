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
  absoluteTitle: "Online Bookkeeping & Tax Preparation | Clarivo Accounting",
  description:
    "Remote US online bookkeeping, QuickBooks Online cleanup, small business tax planning, LLC & S-Corp tax preparation, and IRS e-filing. Book a free call.",
  path: "/",
  keywords: [
    "online bookkeeping services",
    "small business bookkeeping services",
    "monthly bookkeeping services",
    "small business tax preparation",
    "small business tax planning",
    "QuickBooks Online bookkeeping",
    "catch-up bookkeeping",
    "ecommerce Shopify bookkeeping",
    "LLC and S-Corp tax preparation",
    "Clarivo Accounting LLC",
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
    name: "Online Bookkeeping & Small Business Tax Services | Clarivo Accounting LLC",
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
      <Guides copy={homeCopy.guides} guides={content.guides} actionHref="/guides" actionLabel="Browse all guides" />
      <ContactHero id="contact" />
    </StaticSiteLayout>
  );
}
