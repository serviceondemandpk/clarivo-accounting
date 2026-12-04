const socialLinks = [
  process.env.NEXT_PUBLIC_LINKEDIN_URL,
  process.env.NEXT_PUBLIC_FACEBOOK_URL,
  process.env.NEXT_PUBLIC_INSTAGRAM_URL,
  process.env.NEXT_PUBLIC_X_URL,
].filter(Boolean);

export const site = {
  name: "Clarivo Accounting LLC",
  shortName: "Clarivo",
  domain: "https://www.clarivoaccounting.com",
  description:
    "Professional tax preparation, IRS e-filing, monthly bookkeeping, business accounting, and payroll record support for individuals, freelancers, and small businesses across the United States.",
  defaultOgImage: {
    url: "/images/clarivo-hero.jpg",
    width: 1536,
    height: 1024,
    alt: "Clarivo Accounting LLC tax advisor meeting with a small business owner",
  },
  priceRange: "$$",
  areaServed: "United States",
  contact: {
    address: "30 N Gould St Ste R, Sheridan, WY 82801",
    streetAddress: "30 N Gould St Ste R",
    city: "Sheridan",
    state: "WY",
    postalCode: "82801",
    country: "US",
    phone: "+1 (307) 394-3674",
    email: "info@clarivoaccounting.com",
  },
  sameAs: socialLinks,
  navigation: [
    { label: "Services", href: "/services" },
    { label: "Guides", href: "/guides" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
  ],
};
