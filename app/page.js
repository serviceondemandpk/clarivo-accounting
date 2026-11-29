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
import SiteLayout from "@/components/layout/SiteLayout";
import { site } from "@/config/site";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: site.name,
    url: site.domain,
    description: site.description,
    areaServed: { "@type": "Country", name: "United States" },
    serviceType: ["Tax preparation", "Bookkeeping", "Tax planning", "Payroll tax compliance"],
  };

  return <SiteLayout><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /><Hero /><TrustStrip /><Services /><Industries /><TeamPortal /><AnnualPlan /><ClientNotes /><Plans /><FAQs /><Guides /><Contact /></SiteLayout>;
}
