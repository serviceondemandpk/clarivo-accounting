import SiteLayout from "@/components/layout/SiteLayout";
import ContactHero from "@/components/sections/ContactHero";
import Guides from "@/components/sections/Guides";
import { site } from "@/config/site";
import { getGuidePages, getHomeContent } from "@/lib/api/content";
import { buildBreadcrumbSchema, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

export async function generateMetadata() {
  const title = `Small Business Tax & Bookkeeping Guides | ${site.name}`;
  const description =
    "US guides on small business bookkeeping costs, LLC bookkeeping, QuickBooks cleanup, Shopify bookkeeping, S-Corp tax planning & tax checklists.";

  return buildPageMetadata({
    absoluteTitle: title,
    description,
    path: "/guides",
    keywords: [
      "small business bookkeeping guides",
      "small business bookkeeping cost guide",
      "LLC vs S-Corp tax guide",
      "QuickBooks cleanup checklist",
      "Shopify ecommerce bookkeeping guide",
      "tax preparation guides",
      "Clarivo Accounting LLC guides",
    ],
  });
}

export default async function GuidesPage() {
  const [{ homeCopy }, guidePages] = await Promise.all([getHomeContent(), getGuidePages()]);
  const guides = guidePages.map(({ slug, category, title, detail, readTime, image, alt }) => ({
    slug,
    category,
    title,
    detail,
    readTime,
    image,
    alt,
    href: `/guides/${slug}`,
  }));

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${homeCopy.guides.title.join(" ")} | ${site.name}`,
    description:
      "Plain-English tax preparation, tax planning, bookkeeping, QuickBooks, and e-commerce accounting guides from Clarivo Accounting LLC.",
    url: `${site.domain}/guides`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: guides.map((guide, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: guide.title,
        url: `${site.domain}/guides/${guide.slug}`,
      })),
    },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
  ]);

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <Guides
        actionHref="/services"
        actionLabel="Explore all services"
        copy={homeCopy.guides}
        guides={guides}
        headingAs="h1"
      />
      <ContactHero />
    </SiteLayout>
  );
}
