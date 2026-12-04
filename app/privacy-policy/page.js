import PolicyPage from "@/components/legal/PolicyPage";
import { getLegalContent } from "@/lib/api/content";
import { buildBreadcrumbSchema, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

export async function generateMetadata() {
  const content = await getLegalContent("privacy");
  return buildPageMetadata({
    title: content.metaTitle,
    description: content.metaDescription,
    path: "/privacy-policy",
    keywords: content.keywords,
    type: "article",
  });
}

export default async function PrivacyPolicyPage() {
  const content = await getLegalContent("privacy");
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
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
