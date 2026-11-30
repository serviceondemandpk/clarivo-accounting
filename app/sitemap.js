import { site } from "@/config/site";
import { getServicePages } from "@/lib/api/content";

export default async function sitemap() {
  const services = await getServicePages();
  const staticPages = ["/services", "/privacy-policy", "/terms-of-service"].map((path) => ({
    url: `${site.domain}${path}`,
    changeFrequency: "yearly",
    priority: path === "/services" ? 0.9 : 0.4,
  }));
  const servicePages = services.map((service) => ({
    url: `${site.domain}/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));
  return [{ url: site.domain, changeFrequency: "monthly", priority: 1 }, ...staticPages, ...servicePages];
}
