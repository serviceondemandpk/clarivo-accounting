import { site } from "@/config/site";
import { getGuidePages, getServicePages } from "@/lib/api/content";
import { SITE_LAST_MODIFIED } from "@/lib/seo";

const serviceImagePaths = {
  "tax-preparation": "/images/clarivo-tax-calculator.jpg",
  "tax-planning": "/images/clarivo-tax-advisor.jpg",
  bookkeeping: "/images/clarivo-bookkeeper.jpg",
  "catch-up-bookkeeping": "/images/clarivo-bookkeeper.jpg",
  "quickbooks-bookkeeping": "/images/clarivo-industry-creative.jpg",
  "ecommerce-bookkeeping": "/images/clarivo-industry-ecommerce.jpg",
  "business-accounting": "/images/clarivo-industry-startup.jpg",
  "payroll-support": "/images/clarivo-payroll-specialist.jpg",
};

export default async function sitemap() {
  const [services, guides] = await Promise.all([getServicePages(), getGuidePages()]);

  const staticRoutes = [
    { path: "/services", changeFrequency: "monthly", priority: 0.9 },
    { path: "/guides", changeFrequency: "weekly", priority: 0.9 },
    { path: "/pricing", changeFrequency: "monthly", priority: 0.85 },
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/contact-us", changeFrequency: "monthly", priority: 0.85 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms-of-service", changeFrequency: "yearly", priority: 0.3 },
  ].map(({ path, changeFrequency, priority }) => ({
    url: `${site.domain}${path}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency,
    priority,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${site.domain}/services/${service.slug}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.9,
    images: [`${site.domain}${serviceImagePaths[service.slug] || "/images/clarivo-tax-advisor.jpg"}`],
  }));

  const guideRoutes = guides.map((guide) => ({
    url: `${site.domain}/guides/${guide.slug}`,
    lastModified: guide.dateModified || SITE_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.8,
    ...(guide.image ? { images: [`${site.domain}${guide.image}`] } : {}),
  }));

  return [
    {
      url: site.domain,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${site.domain}/images/clarivo-hero.jpg`,
        `${site.domain}/images/clarivo-office-background.jpg`,
      ],
    },
    ...staticRoutes,
    ...serviceRoutes,
    ...guideRoutes,
  ];
}
