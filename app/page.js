import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import Services from "@/components/sections/Services";
import Industries from "@/components/sections/Industries";
import TeamPortal from "@/components/sections/TeamPortal";
import AnnualPlan from "@/components/sections/AnnualPlan";
import ClientNotes from "@/components/sections/ClientNotes";
import Plans from "@/components/sections/Plans";
import FAQs from "@/components/sections/FAQs";
import Guides from "@/components/sections/Guides";
import Contact from "@/components/sections/Contact";
import { StaticSiteLayout } from "@/components/layout/SiteLayout";
import { site } from "@/config/site";
import { getHomeContent, getServicePages } from "@/lib/api/content";
import { mockHomeContent, servicePages as mockServicePages } from "@/data/mock";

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
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": `${site.domain}/#accountingservice`,
    name: site.name,
    url: site.domain,
    description: site.description,
    telephone: site.contact.phone,
    email: site.contact.email,
    logo: `${site.domain}/images/logo.png`,
    image: `${site.domain}/images/clarivo-hero.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "30 N Gould St Ste R",
      addressLocality: "Sheridan",
      addressRegion: "WY",
      postalCode: "82801",
      addressCountry: "US",
    },
    areaServed: { "@type": "Country", name: "United States" },
    serviceType: ["Tax preparation", "Bookkeeping", "Tax planning", "Payroll tax compliance"],
  };

  return <StaticSiteLayout footerCopy={homeCopy.footer} footerServices={servicePages.map(({ name, slug }) => ({ title: name, slug }))}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /><Hero copy={homeCopy.hero} slides={content.heroSlides} /><TrustStrip copy={homeCopy.trustStrip} tools={content.businessTools} /><Services copy={homeCopy.services} services={content.services} /><Industries copy={homeCopy.industries} industries={content.industries} /><TeamPortal copy={homeCopy.team} demo={content.demoWorkspace} teamRoles={content.teamRoles} /><AnnualPlan copy={homeCopy.annual} milestones={content.milestones} /><ClientNotes copy={homeCopy.clientNotes} principles={content.accountingPrinciples} /><Plans copy={homeCopy.plans} plans={content.servicePlans} /><FAQs copy={homeCopy.faqs} faqs={content.faqs} /><Guides copy={homeCopy.guides} guides={content.guides} /><Contact actions={homeCopy.contactActions} copy={homeCopy.contact} services={content.services} /></StaticSiteLayout>;
}
