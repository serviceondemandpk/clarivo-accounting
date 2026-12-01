import { site } from "@/config/site";
import { getServicePages } from "@/lib/api/content";

export default async function sitemap() {
  const services = await getServicePages();
  const staticPages = ["/services", "/about", "/pricing", "/contact", "/privacy-policy", "/terms-of-service"].map((path) => ({
    url: `${site.domain}${path}`,
    changeFrequency: "yearly",
    priority: ["/services", "/about", "/pricing", "/contact"].includes(path) ? 0.8 : 0.4,
  }));
  const servicePages = services.map((service) => ({
    url: `${site.domain}/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));
  return [{ url: site.domain, changeFrequency: "monthly", priority: 1 }, ...staticPages, ...servicePages];
}
