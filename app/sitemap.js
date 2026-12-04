import { site } from "@/config/site";
import { getGuidePages, getServicePages } from "@/lib/api/content";

export default async function sitemap() {
  const [services, guides] = await Promise.all([getServicePages(), getGuidePages()]);
  const staticPages = ["/services", "/guides", "/about", "/pricing", "/contact-us", "/privacy-policy", "/terms-of-service"].map((path) => ({
    url: `${site.domain}${path}`,
    changeFrequency: "yearly",
    priority: ["/services", "/guides", "/about", "/pricing", "/contact-us"].includes(path) ? 0.8 : 0.4,
  }));
  const servicePages = services.map((service) => ({
    url: `${site.domain}/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));
  const guidePages = guides.map((guide) => ({
    url: `${site.domain}/guides/${guide.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  return [{ url: site.domain, changeFrequency: "monthly", priority: 1 }, ...staticPages, ...servicePages, ...guidePages];
}
