import PolicyPage from "@/components/legal/PolicyPage";
import { getLegalContent } from "@/lib/api/content";

export async function generateMetadata() {
  const content = await getLegalContent("terms");
  const title = `${content.metaTitle} | Clarivo Accounting LLC`;
  return {
    title: content.metaTitle,
    description: content.metaDescription,
    keywords: content.keywords,
    alternates: { canonical: "/terms-of-service" },
    openGraph: { type: "article", url: "/terms-of-service", title, description: content.openGraphDescription, images: [{ url: "/images/clarivo-hero.jpg", width: 1536, height: 1024, alt: "Clarivo Accounting LLC tax advisor consultation" }] },
    twitter: { card: "summary_large_image", title, description: content.openGraphDescription, images: ["/images/clarivo-hero.jpg"] },
  };
}

export default async function TermsOfServicePage() {
  const content = await getLegalContent("terms");
  return <PolicyPage eyebrow={content.eyebrow} title={content.title} intro={content.intro} sections={content.sections} />;
}
