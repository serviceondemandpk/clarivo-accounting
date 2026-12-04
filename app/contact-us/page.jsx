import ContactSection from "@/components/forms/ContactSection";
import SiteLayout from "@/components/layout/SiteLayout";
import ContactHero from "@/components/sections/ContactHero";
import { site } from "@/config/site";
import { buildBreadcrumbSchema, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  absoluteTitle: "Book a Free Tax & Bookkeeping Consultation | Clarivo Accounting",
  description:
    "Contact Clarivo Accounting LLC in Sheridan, WY to book a free tax preparation, IRS e-filing, monthly bookkeeping, or small business accounting consultation.",
  path: "/contact-us",
  keywords: [
    "contact Clarivo Accounting LLC",
    "book tax preparation consultation",
    "free bookkeeping consultation",
    "request tax preparation quote",
    "small business accountant contact",
    "Sheridan Wyoming tax preparer phone",
    "remote US tax and bookkeeping quote",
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
