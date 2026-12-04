import SiteLayout from "@/components/layout/SiteLayout";
import ContactHero from "@/components/sections/ContactHero";
import Guides from "@/components/sections/Guides";
import { site } from "@/config/site";
import { getHomeContent } from "@/lib/api/content";
import { buildBreadcrumbSchema, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

export async function generateMetadata() {
  const title = `Tax & Bookkeeping Guides | ${site.name}`;
  const description =
    "Plain-English guides on tax preparation checklists, LLC vs. S-Corp filings, small business tax deductions, monthly bookkeeping, and payroll records.";

  return buildPageMetadata({
    absoluteTitle: title,
    description,
    path: "/guides",
    keywords: [
      "tax preparation guides",
      "small business bookkeeping guides",
      "LLC vs S-Corp tax guide",
      "small business tax deductions checklist",
      "catch-up bookkeeping checklist",
      "payroll records checklist",
      "Clarivo Accounting LLC guides",
    ],
  });
}

export default async function GuidesPage() {
  const { homeCopy, guides } = await getHomeContent();

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${homeCopy.guides.title.join(" ")} | ${site.name}`,
    description:
      "Plain-English tax preparation, bookkeeping, business accounting, and payroll record guides from Clarivo Accounting LLC.",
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
      <Guides copy={homeCopy.guides} guides={guides} headingAs="h1" />
      <ContactHero />
    </SiteLayout>
  );
}
