import { notFound } from "next/navigation";
import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import ContactHero from "@/components/sections/ContactHero";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { getGuidePage, getGuidePages } from "@/lib/api/content";
import { site } from "@/config/site";
import { buildBreadcrumbSchema, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  const guides = await getGuidePages();
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = await getGuidePage(slug);
  if (!guide) return {};

  const base = buildPageMetadata({
    absoluteTitle: guide.metaTitle,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    keywords: guide.keywords ?? [guide.category, guide.title, site.name],
    type: "article",
    image: {
      url: guide.image,
      width: 1536,
      height: 1024,
      alt: guide.alt,
    },
  });

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      publishedTime: guide.datePublished,
      modifiedTime: guide.dateModified,
      section: guide.category,
      authors: [site.name],
    },
  };
}

export default async function GuideDetailPage({ params }) {
  const { slug } = await params;
  const [guide, allGuides] = await Promise.all([getGuidePage(slug), getGuidePages()]);
  if (!guide) notFound();

  const relatedGuides = allGuides.filter((item) => item.slug !== guide.slug).slice(0, 2);

  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    image: `${site.domain}${guide.image}`,
    articleSection: guide.category,
    keywords: guide.keywords?.join(", "),
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${site.domain}/guides/${guide.slug}`,
    },
    author: {
      "@type": "Organization",
      name: site.name,
      url: site.domain,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.domain,
      logo: {
        "@type": "ImageObject",
        url: `${site.domain}/images/logo.png`,
      },
    },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: guide.title, path: `/guides/${guide.slug}` },
  ]);

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <div className="guide-detail-page">
        <article>
          <header className="guide-detail-hero">
            <div className="container">
              <Link className="guide-detail-breadcrumb" href="/guides">
                <ArrowIcon className="h-4 w-4 rotate-180" /> All guides
              </Link>
              <p className="guide-detail-category">{guide.category} guide</p>
              <h1>{guide.title}</h1>
              <p className="guide-detail-summary">{guide.detail}</p>
              <div className="guide-detail-image">
                <OptimizedImage
                  alt={guide.alt}
                  className="object-cover"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 1200px"
                  src={guide.image}
                />
              </div>
            </div>
          </header>

          <div className="container">
            <div className="guide-detail-content">
              <p className="guide-detail-intro">{guide.intro}</p>
              {guide.sections.map((section) => (
                <section className="guide-detail-section" key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.items?.length > 0 && (
                    <ul>
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {section.links?.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      {section.links.map((link) => (
                        <Link className="guide-detail-back" href={link.href} key={link.href}>
                          {link.label} <ArrowIcon />
                        </Link>
                      ))}
                    </div>
                  )}
                </section>
              ))}

              {guide.resources?.length > 0 && (
                <section className="guide-detail-section">
                  <h2>Official IRS &amp; SBA references</h2>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {guide.resources.map((resource) => (
                      <a
                        className="guide-detail-back"
                        href={resource.url}
                        key={resource.url}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {resource.title} <ArrowIcon />
                      </a>
                    ))}
                  </div>
                </section>
              )}

              {relatedGuides.length > 0 && (
                <section className="guide-detail-section">
                  <h2>Continue reading</h2>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {relatedGuides.map((related) => (
                      <Link
                        className="guide-detail-back"
                        href={`/guides/${related.slug}`}
                        key={related.slug}
                      >
                        {related.title} <ArrowIcon />
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              <div className="guide-detail-actions">
                <Link className="guide-detail-service-link" href={`/services/${guide.serviceSlug}`}>
                  Explore {guide.category.toLowerCase()} services <ArrowIcon />
                </Link>
                <Link className="guide-detail-back" href="/guides">
                  Browse all guides
                </Link>
              </div>
            </div>
          </div>
        </article>
      </div>
      <ContactHero />
    </SiteLayout>
  );
}
