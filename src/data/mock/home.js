import { guidePages } from "@/data/mock/guides";

export const businessTools = [
  { name: "QuickBooks Online", mark: "" },
  { name: "IRS E-Filing", mark: "" },
  { name: "Monthly Bookkeeping", mark: "" },
  { name: "Catch-Up Cleanup", mark: "" },
  { name: "1099-NEC Tracking", mark: "" },
  { name: "E-Commerce Bookkeeping", mark: "" },
];

export const heroSlides = [
  { image: "/images/clarivo-hero.jpg", alt: "A tax advisor meeting with a small business owner" },
  { image: "/images/clarivo-office-background.jpg", alt: "A quiet, warmly lit accounting office" },
  { image: "/images/clarivo-tax-calculator.jpg", alt: "A business owner reviewing tax documents and figures" },
];

export const services = [
  {
    number: "01",
    slug: "tax-preparation",
    title: "Tax Preparation & E-Filing",
    description: "Federal and state tax return preparation and IRS e-filing for individuals, LLCs, partnerships, and S-Corporations.",
    details: ["Individual Form 1040", "LLC & S-Corp returns", "Federal and state e-filing"],
    image: "/images/clarivo-tax-calculator.jpg",
    featured: true,
  },
  {
    number: "02",
    slug: "bookkeeping",
    title: "Bookkeeping Services",
    description: "Monthly small business bookkeeping, statement reconciliations, and clear financial reports inside QuickBooks Online.",
    details: ["Monthly bookkeeping", "Catch-up cleanup", "QuickBooks Online"],
    image: "/images/clarivo-bookkeeper.jpg",
  },
  {
    number: "03",
    slug: "business-accounting",
    title: "Business Accounting",
    description: "General ledger oversight, month-end close, AP/AR tracking, and management financial statements for growing teams.",
    details: ["General ledger close", "AP & AR tracking", "Financial reporting"],
    image: "/images/clarivo-industry-startup.jpg",
  },
  {
    number: "04",
    slug: "payroll-support",
    title: "Payroll & Compliance",
    description: "Payroll bookkeeping and reconciliation connecting Gusto, ADP, Paychex, and QuickBooks Payroll reports to your books.",
    details: ["Payroll record organization", "Wage & tax reconciliation", "Payroll ledger tie-out"],
    image: "/images/clarivo-payroll-specialist.jpg",
  },
];

export const specializedServiceLinks = [
  { slug: "tax-planning", label: "Small Business Tax Planning" },
  { slug: "catch-up-bookkeeping", label: "Catch-Up Bookkeeping" },
  { slug: "quickbooks-bookkeeping", label: "QuickBooks Online Support" },
  { slug: "ecommerce-bookkeeping", label: "E-Commerce & Shopify Bookkeeping" },
];

export const industries = [
  { title: "Individuals and families", detail: "Individual tax return preparation based on your filing requirements.", image: "/images/clarivo-tax-calculator.jpg", alt: "Tax documents and calculator on a desk." },
  { title: "Freelancers and contractors", detail: "Tax preparation and organized income and expense records.", image: "/images/clarivo-industry-creative.jpg", alt: "Freelancer working at a computer in a creative workspace." },
  { title: "Self-employed professionals", detail: "Tax return and bookkeeping support for self-employed work.", image: "/images/clarivo-tax-advisor.jpg", alt: "Professional reviewing financial documents." },
  { title: "Small business owners", detail: "Bookkeeping, accounting support, and eligible business tax preparation.", image: "/images/clarivo-industry-startup.jpg", alt: "Small business owners working together." },
  { title: "LLCs and startups", detail: "Organized financial records and tax preparation support.", image: "/images/clarivo-industry-startup.jpg", alt: "Startup colleagues collaborating around a laptop." },
  { title: "E-commerce businesses", detail: "Bookkeeping support for online sellers and e-commerce businesses.", image: "/images/clarivo-industry-ecommerce.jpg", alt: "E-commerce shop owner packing an online order." },
  { title: "Consultants and service providers", detail: "Bookkeeping and tax preparation for professional services.", image: "/images/clarivo-industry-healthcare.jpg", alt: "Professional discussing business paperwork." },
  { title: "Creative agencies", detail: "Bookkeeping and tax support for creative businesses.", image: "/images/clarivo-industry-creative.jpg", alt: "Creative studio owner working at a computer." },
  { title: "Restaurants and hospitality", detail: "Bookkeeping and payroll record support for hospitality businesses.", image: "/images/clarivo-industry-restaurant.jpg", alt: "Chef preparing a meal in a restaurant kitchen." },
  { title: "Construction and contracting", detail: "Organized records and accounting support for contractors.", image: "/images/clarivo-industry-construction.jpg", alt: "Construction contractor reviewing plans at a building site." },
];

export const milestones = [
  { month: "CONSULTATION", title: "Initial consultation", detail: "Tell us about your tax preparation or bookkeeping requirements." },
  { month: "INFORMATION", title: "Information collection", detail: "We identify the documents and information required for your selected service." },
  { month: "SCOPE & PRICING", title: "Scope and pricing", detail: "We explain the service scope, pricing, and expected timeline before work begins." },
  { month: "DELIVERY", title: "Service delivery", detail: "Your engagement is handled according to the agreed scope and applicable requirements." },
  { month: "ONGOING SUPPORT", title: "Continued support", detail: "Contact us for future tax preparation, bookkeeping, and accounting support." },
];

export const faqs = [
  { question: "Do you provide both tax preparation and bookkeeping services?", answer: "Yes. Clarivo Accounting LLC offers tax preparation, tax planning, IRS e-filing, and monthly bookkeeping services for US individuals and small businesses." },
  { question: "Do you serve clients across the United States?", answer: "Yes. Based in Sheridan, Wyoming, we provide remote accounting, bookkeeping, and tax services for eligible clients across the United States." },
  { question: "Do you work with LLCs, S-Corps, and small businesses?", answer: "Yes. We support single-member LLCs (Schedule C), multi-member LLCs and partnerships (Form 1065), S-Corporations (Form 1120-S), freelancers, and e-commerce stores." },
  { question: "Which bookkeeping software do you support?", answer: "We work directly inside QuickBooks Online so you always retain full ownership and portability of your financial data—never locked into proprietary software." },
  { question: "Can you help with behind-schedule or catch-up bookkeeping?", answer: "Yes. We offer dedicated catch-up bookkeeping and QuickBooks file cleanup projects to reconcile prior months or years before transitioning into monthly support." },
  { question: "Do you handle Shopify and e-commerce bookkeeping?", answer: "Yes. Our e-commerce bookkeeping reconciles gross sales, merchant fees, refunds, COGS, and sales tax liabilities across Shopify, Amazon, Stripe, and PayPal." },
  { question: "Can I hire Clarivo for monthly bookkeeping?", answer: "Yes. Monthly bookkeeping quotes are scoped transparently around your transaction volume, account count, and reporting needs before work begins." },
  { question: "How can I get started?", answer: "Book a free consultation through our contact page to discuss your records. We will review your needs and provide a clear written scope and quote." },
];

export const accountingPrinciples = [
  { title: "Tax and bookkeeping in one place", text: "Access monthly bookkeeping, tax planning, and tax preparation through one coordinated team." },
  { title: "Client-owned QuickBooks files", text: "Keep full ownership and portability of your accounting records inside QuickBooks Online." },
  { title: "Clear scope before work begins", text: "Know exactly which accounts, schedules, deliverables, and fees are included upfront." },
  { title: "Built for US LLCs & online sellers", text: "Support tailored to Schedule C, Form 1065, Form 1120-S, and multi-processor e-commerce payouts." },
  { title: "Year-round communication", text: "Get proactive support for quarterly estimates, clean closes, and tax readiness all year." },
];

export const servicePlans = [
  {
    name: "Individual & LLC tax preparation",
    description: "For individuals, freelancers, and LLCs needing accurate federal and state tax filing.",
    services: ["Form 1040, Schedule C, 1065 & 1120-S", "Federal and state IRS e-filing", "Prior-year & amended return support"],
  },
  {
    name: "Monthly bookkeeping",
    description: "For small businesses wanting tax-ready books inside QuickBooks Online every month.",
    services: ["Transaction categorization & reconciliations", "Monthly P&L & Balance Sheet reports", "Dedicated LLC & e-commerce support"],
  },
  {
    name: "Tax planning & accounting",
    description: "For growing businesses needing general ledger oversight and proactive tax strategy.",
    services: ["LLC vs. S-Corp & quarterly projections", "General ledger close & AP/AR tracking", "Payroll bookkeeping reconciliation"],
  },
];

export const guides = guidePages.slice(0, 6).map(({ slug, category, title, detail, readTime, image, alt }) => ({
  slug,
  category,
  title,
  detail,
  readTime,
  image,
  alt,
  href: `/guides/${slug}`,
}));

// Changeable section copy is kept with the local content so a CMS/API can replace it.
export const homeCopy = {
  hero: {
    proof: ["Online bookkeeping", "Tax preparation", "Tax planning"],
    title: ["Online Bookkeeping & Tax Services", "for US Small Businesses"],
    description: "Simplify your books and taxes with Clarivo Accounting LLC. We provide remote monthly bookkeeping, QuickBooks cleanup, tax planning, and IRS e-filing for freelancers, LLCs, and small businesses nationwide.",
    primaryAction: "Get Started",
    secondaryAction: "Book a Consultation",
    footnote: "Client-owned QuickBooks Online records, plain-English communication, and clear scope pricing confirmed before work begins.",
  },
  services: {
    title: ["Our core services", "for individuals and businesses"],
    description: "Tax preparation, tax planning, monthly & catch-up bookkeeping, e-commerce accounting, and payroll record support.",
    action: "Explore this service",
  },
  industries: { eyebrow: "Who we serve", title: ["Individuals, freelancers,", "and small businesses"] },
  annual: {
    eyebrow: "How our process works",
    title: "A clear process from consultation to continued support.",
    description: "We explain the information needed, service scope, pricing, and expected timeline before work begins.",
  },
  clientNotes: {
    eyebrow: "Why choose Clarivo Accounting LLC?",
    title: "Practical support for your tax and financial records.",
    description: "Our approach focuses on organized documentation, clear communication, and client-owned accounting records.",
  },
  plans: {
    eyebrow: "Pricing",
    title: ["Transparent pricing", "for tax and bookkeeping"],
    description: "Pricing depends on the type of service, entity structure, transaction volume, and documentation involved.",
    price: "Custom scope quote",
    feeNote: "Scope and fee confirmed in writing before work begins",
    action: "Request a quote",
    addOnsLabel: "SPECIALIZED SUPPORT",
    addOns: ["Small business tax planning", "Catch-up bookkeeping", "QuickBooks Online cleanup", "E-commerce & Shopify bookkeeping"],
  },
  faqs: {
    eyebrow: "FAQ",
    title: ["Frequently asked", "questions"],
    description: "Find answers about our online bookkeeping, tax planning, tax preparation, and pricing.",
    prompt: "Have a question about your service needs?",
    action: "Contact us",
  },
  guides: {
    eyebrow: "Guides for owners",
    title: ["Plain-English guides", "for business owners"],
    action: "All guides",
    cardAction: "Explore",
  },
  contact: {
    eyebrow: "Get started",
    title: ["Ready to get your taxes", "and books organized?"],
    description: "Contact Clarivo Accounting LLC to discuss your tax preparation or bookkeeping requirements.",
  },
  footer: {
    description: "Clarivo Accounting LLC helps US individuals, freelancers, LLCs, and small businesses with online bookkeeping, QuickBooks cleanup, tax planning, tax preparation, and payroll record support.",
    note: "Bookkeeping | Tax Planning | Tax Preparation | Accounting Support",
  },
  trustStrip: { label: "Platforms & workflows we support" },
  contactActions: { explore: "Browse accounting services", request: "Get started" },
  serviceIndex: {
    metaTitle: "Small Business Accounting & Tax Services | Clarivo Accounting",
    metaDescription: "Explore Clarivo Accounting LLC US services: monthly & catch-up bookkeeping, QuickBooks, Shopify bookkeeping, tax planning, tax prep & payroll support.",
    eyebrow: "Clarivo Accounting LLC services",
    title: "Small business accounting, bookkeeping, and tax services.",
    description: "Explore services for individuals, freelancers, LLCs, and e-commerce businesses across the United States.",
    cardLabel: "SERVICE",
    action: "Learn more",
  },
  serviceDetail: {
    eyebrow: "Clarivo Accounting LLC service",
    requestAction: "Contact us",
    helpEyebrow: "Service details",
    helpTitle: "Support based on your requirements.",
    questionsEyebrow: "Frequently asked questions",
    questionsTitle: "Frequently asked questions.",
    questionsDescription: "Every business is different. Contact us to talk through your specific needs.",
    closingEyebrow: "Talk with Clarivo",
    closingTitle: "Discuss your service requirements.",
  },
};
