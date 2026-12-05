import ContactSection from "@/components/forms/ContactSection";
import SiteLayout from "@/components/layout/SiteLayout";
import ContactHero from "@/components/sections/ContactHero";
import { site } from "@/config/site";
import { buildBreadcrumbSchema, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  absoluteTitle: "Book a Free Accounting & Tax Consultation | Clarivo Accounting",
  description:
    "Contact Clarivo Accounting LLC for a free consultation on US monthly bookkeeping, QuickBooks cleanup, small business tax planning & tax prep.",
  path: "/contact-us",
  keywords: [
    "contact Clarivo Accounting LLC",
    "bookkeeping consultation",
    "small business tax preparation consultation",
    "request bookkeeping quote",
    "remote US accounting consultation",
  ],
  image: {
    url: "/images/contact-hero.png",
    width: 1536,
    height: 1024,
    alt: "Speak with Clarivo Accounting LLC about tax preparation and bookkeeping",
  },
});

export default function ContactPage() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Clarivo Accounting LLC",
    description: metadata.description,
    url: `${site.domain}/contact-us`,
    mainEntity: { "@id": `${site.domain}/#accountingservice` },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact-us" },
  ]);

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(contactPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <ContactSection />
      <ContactHero />
    </SiteLayout>
  );
}
