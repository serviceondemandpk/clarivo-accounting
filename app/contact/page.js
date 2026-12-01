import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import SectionHeading from "@/components/ui/SectionHeading";
import CallbackForm from "@/components/forms/CallbackForm";
import { getHomeContent } from "@/lib/api/content";
import { site } from "@/config/site";

export const metadata = {
  title: { absolute: "Contact Clarivo Accounting | Tax & Bookkeeping Services" },
  description: "Contact Clarivo Accounting for individual tax preparation, business tax filing, bookkeeping, and accounting support across the United States.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const content = await getHomeContent();

  return (
    <SiteLayout>
      <section className="bg-canvas py-section">
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrow="Contact Clarivo Accounting"
            title="Contact Clarivo Accounting"
            description="Have questions about tax preparation or bookkeeping? We are ready to discuss your requirements and explain how our services work."
          />
          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <address className="not-italic leading-relaxed text-muted">
              <h2 className="font-display text-2xl text-ink">{site.name}</h2>
              <p className="mt-3">Tax Preparation | E-Filing | Bookkeeping</p>
              <p className="mt-6"><strong className="text-ink">Phone:</strong> <a className="underline underline-offset-4" href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}>{site.contact.phone}</a></p>
              <p className="mt-2"><strong className="text-ink">Email:</strong> <a className="underline underline-offset-4" href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
              <p className="mt-2"><strong className="text-ink">Website:</strong> <a className="underline underline-offset-4" href={site.domain}>{site.domain}</a></p>
              <p className="mt-6"><strong className="text-ink">Business address:</strong><br />{site.contact.address}<br />United States</p>
              <p className="mt-4"><strong className="text-ink">Business hours:</strong> By appointment</p>
            </address>
            <div className="service-card">
              <h2 className="mb-6 font-display text-2xl text-ink">Submit an inquiry</h2>
              <CallbackForm services={content.services} />
              <p className="mt-5 text-sm text-muted">Prefer to talk? <Link className="underline underline-offset-4" href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}>Call {site.contact.phone}</Link>.</p>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
