import { notFound } from "next/navigation";
import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { getGuidePage, getGuidePages } from "@/lib/api/content";
import { site } from "@/config/site";

export async function generateStaticParams() {
  const guides = await getGuidePages();
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = await getGuidePage(slug);
  if (!guide) return {};

  return {
    title: { absolute: guide.metaTitle },
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      title: guide.metaTitle,
      description: guide.description,
      url: `${site.domain}/guides/${guide.slug}`,
      images: [{ url: guide.image, alt: guide.alt }],
    },
    twitter: { card: "summary_large_image", title: guide.metaTitle, description: guide.description, images: [guide.image] },
  };
}

export default async function GuideDetailPage({ params }) {
  const { slug } = await params;
  const guide = await getGuidePage(slug);
  if (!guide) notFound();

  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    image: `${site.domain}${guide.image}`,
    mainEntityOfPage: `${site.domain}/guides/${guide.slug}`,
    publisher: { "@type": "Organization", name: site.name, url: site.domain },
  };

  return (
    <SiteLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <div className="guide-detail-page">
        <article>
          <header className="guide-detail-hero">
            <div className="container">
              <Link className="guide-detail-breadcrumb" href="/guides"><ArrowIcon className="h-4 w-4 rotate-180" /> All guides</Link>
              <p className="guide-detail-category">{guide.category} guide</p>
              <h1>{guide.title}</h1>
              <p className="guide-detail-summary">{guide.detail}</p>
              <div className="guide-detail-image">
                <OptimizedImage alt={guide.alt} className="object-cover" fill priority sizes="(max-width: 768px) 100vw, 1200px" src={guide.image} />
              </div>
            </div>
          </header>

          <div className="container">
            <div className="guide-detail-content">
              <p className="guide-detail-intro">{guide.intro}</p>
              {guide.sections.map((section) => (
                <section className="guide-detail-section" key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.items?.length > 0 && (
                    <ul>
                      {section.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                </section>
              ))}
              <div className="guide-detail-actions">
                <Link className="guide-detail-service-link" href={`/services/${guide.serviceSlug}`}>Explore {guide.category.toLowerCase()} services <ArrowIcon /></Link>
                <Link className="guide-detail-back" href="/guides">Browse all guides</Link>
              </div>
            </div>
          </div>
        </article>
      </div>
    </SiteLayout>
  );
}
