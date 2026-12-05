import { site } from "@/config/site";

export const SITE_LAST_MODIFIED = "2026-12-05T00:00:00.000Z";

/** Safely serialize JSON-LD for <script type="application/ld+json"> per Next.js guidelines. */
export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function absoluteUrl(path = "/") {
  if (!path || path === "/") return site.domain;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${site.domain}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path = "/",
  keywords = [],
  type = "website",
  image = site.defaultOgImage,
  noIndex = false,
}) {
  const canonicalUrl = absoluteUrl(path);
  const resolvedTitle = absoluteTitle ?? title;
  const resolvedImage = typeof image === "string"
    ? { url: image, width: 1536, height: 1024, alt: resolvedTitle }
    : image;

  return {
    ...(absoluteTitle ? { title: { absolute: absoluteTitle } } : title ? { title } : {}),
    description,
    ...(keywords.length > 0 ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_US",
      url: canonicalUrl,
      siteName: site.name,
      title: resolvedTitle,
      description,
      images: [resolvedImage],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [resolvedImage.url],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqs = []) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildAccountingServiceSchema({ includeCatalog = false } = {}) {
  const schema = {
    "@type": "AccountingService",
    "@id": `${site.domain}/#accountingservice`,
    name: site.name,
    alternateName: site.shortName,
    url: site.domain,
    description: site.description,
    telephone: site.contact.phone,
    email: site.contact.email,
    priceRange: site.priceRange,
    logo: {
      "@type": "ImageObject",
      url: `${site.domain}/images/logo.png`,
    },
    image: `${site.domain}${site.defaultOgImage.url}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.contact.streetAddress,
      addressLocality: site.contact.city,
      addressRegion: site.contact.state,
      postalCode: site.contact.postalCode,
      addressCountry: site.contact.country,
    },
    areaServed: {
      "@type": "Country",
      name: site.areaServed,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.contact.phone,
      email: site.contact.email,
      contactType: "customer service",
      areaServed: "US",
      availableLanguage: "English",
    },
    serviceType: [
      "Small business tax preparation",
      "LLC and S-Corp tax return preparation",
      "Small business tax planning",
      "Federal and state IRS e-filing",
      "Small business and monthly bookkeeping",
      "Catch-up bookkeeping and cleanup",
      "QuickBooks Online bookkeeping",
      "E-commerce and Shopify bookkeeping",
      "Outsourced business accounting support",
      "Payroll bookkeeping support",
    ],
    ...(site.sameAs.length > 0 ? { sameAs: site.sameAs } : {}),
  };

  if (includeCatalog) {
    schema.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: "Clarivo Accounting LLC Tax & Bookkeeping Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Small Business & Individual Tax Preparation",
            url: `${site.domain}/services/tax-preparation`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Small Business Tax Planning",
            url: `${site.domain}/services/tax-planning`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Small Business & Monthly Bookkeeping Services",
            url: `${site.domain}/services/bookkeeping`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Catch-Up Bookkeeping & Historical Cleanup",
            url: `${site.domain}/services/catch-up-bookkeeping`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "QuickBooks Online Bookkeeping",
            url: `${site.domain}/services/quickbooks-bookkeeping`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "E-Commerce & Shopify Bookkeeping",
            url: `${site.domain}/services/ecommerce-bookkeeping`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Outsourced Business Accounting Support",
            url: `${site.domain}/services/business-accounting`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Payroll Bookkeeping & Reconciliation Support",
            url: `${site.domain}/services/payroll-support`,
          },
        },
      ],
    };
  }

  return schema;
}
