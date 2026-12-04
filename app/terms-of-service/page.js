import PolicyPage from "@/components/legal/PolicyPage";
import { getLegalContent } from "@/lib/api/content";
import { buildBreadcrumbSchema, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

export async function generateMetadata() {
  const content = await getLegalContent("terms");
  return buildPageMetadata({
    title: content.metaTitle,
    description: content.metaDescription,
    path: "/terms-of-service",
    keywords: content.keywords,
    type: "article",
  });
}

export default async function TermsOfServicePage() {
  const content = await getLegalContent("terms");
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Terms of Use", path: "/terms-of-service" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <PolicyPage
        eyebrow={content.eyebrow}
        title={content.title}
        intro={content.intro}
        sections={content.sections}
      />
    </>
  );
}
