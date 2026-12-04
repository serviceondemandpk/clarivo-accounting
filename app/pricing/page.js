import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata = {
  title: { absolute: "Tax Preparation & Bookkeeping Pricing | Clarivo Accounting LLC" },
  description: "Explore Clarivo Accounting LLC's tax preparation and bookkeeping services. Request a customized quote based on your filing and accounting requirements.",
  alternates: { canonical: "/pricing" },
};

const pricingOptions = [
  {
    title: "Individual Tax Preparation",
    description: "Pricing depends on the tax return type, income sources, filing requirements, and complexity.",
    action: "Request an Individual Tax Quote",
  },
  {
    title: "Business Tax Preparation",
    description: "Business tax preparation pricing depends on entity classification, business activity, reporting requirements, and return complexity.",
    action: "Request a Business Tax Quote",
  },
  {
    title: "Monthly Bookkeeping",
    description: "Monthly bookkeeping packages are based on transaction volume, number of accounts, and required reporting services.",
    action: "Request a Monthly Bookkeeping Quote",
  },
  {
    title: "Catch-Up Bookkeeping",
    description: "Catch-up bookkeeping pricing depends on the number of months involved and the condition of existing records.",
    action: "Request a Catch-Up Bookkeeping Quote",
  },
  {
    title: "Custom Accounting Support",
    description: "Contact us to discuss accounting support based on your business requirements.",
    action: "Contact Us for Pricing",
  },
];

export default function PricingPage() {
  return (
    <SiteLayout>
      <section className="bg-canvas py-section">
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrow="Pricing"
            title="Transparent pricing for tax and bookkeeping services."
            description="Every individual and business has different financial and reporting requirements. Our pricing depends on the type of service, complexity, transaction volume, and documentation involved."
          />
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {pricingOptions.map((option) => (
              <article className="service-card" key={option.title}>
                <h2 className="font-display text-2xl text-ink">{option.title}</h2>
                <p className="mt-4 leading-relaxed text-muted">{option.description}</p>
                <Link className="mt-7 inline-flex font-medium text-forest underline underline-offset-4" href="/contact-us">{option.action}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
