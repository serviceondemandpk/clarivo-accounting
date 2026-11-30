import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/layout/ScrollReveal";
import { getHomeContent, getServicePages } from "@/lib/api/content";

export function StaticSiteLayout({ children, footerCopy, footerServices }) {
  return <><Header /><main>{children}<ScrollReveal /></main><Footer copy={footerCopy} services={footerServices} /></>;
}

export default async function SiteLayout({ children, footerCopy, footerServices }) {
  const [homeContent, servicePages] = await Promise.all([
    footerCopy && footerServices ? null : getHomeContent(),
    footerServices ? null : getServicePages(),
  ]);
  const resolvedFooterCopy = footerCopy ?? homeContent.homeCopy.footer;
  const resolvedFooterServices = footerServices ?? servicePages.map(({ name, slug }) => ({ title: name, slug }));
  return <StaticSiteLayout footerCopy={resolvedFooterCopy} footerServices={resolvedFooterServices}>{children}</StaticSiteLayout>;
}
