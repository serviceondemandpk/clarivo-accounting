import { site } from "@/config/site";
import { getServicePages } from "@/lib/api/content";

export default async function sitemap() {
  const services = await getServicePages();
  const staticPages = ["/services", "/privacy-policy", "/terms-of-service"].map((path) => ({
    url: `${site.domain}${path}`,
    lastModified: new Date(),
    changeFrequency: "yearly",
    priority: path === "/services" ? 0.9 : 0.4,
  }));
  const servicePages = services.map((service) => ({
    url: `${site.domain}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));
  return [{ url: site.domain, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }, ...staticPages, ...servicePages];
}
