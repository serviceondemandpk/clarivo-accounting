import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata = {
  title: { absolute: "About Clarivo Accounting | Tax & Bookkeeping Services" },
  description: "Learn about Clarivo Accounting LLC and our tax preparation, e-filing, bookkeeping, and small business accounting support services.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <SiteLayout>
      <section className="bg-canvas py-section">
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrow="About Clarivo Accounting LLC"
            title="About Clarivo Accounting LLC"
            description="Clarivo Accounting LLC is a Wyoming-registered accounting services company providing tax preparation, e-filing, bookkeeping, and accounting support to individuals and businesses across the United States."
          />
          <p className="mt-8 max-w-3xl leading-relaxed text-muted">
            We understand that managing taxes and financial records can be challenging for individuals and business owners. Our approach focuses on organized documentation, clear communication, and practical financial support.
          </p>
        </div>
      </section>
      <section className="section-space bg-paper">
        <div className="container grid gap-5 md:grid-cols-3">
          <article className="service-card">
            <h2 className="font-display text-2xl text-ink">Our mission</h2>
            <p className="mt-4 leading-relaxed text-muted">To provide dependable tax preparation and bookkeeping services that help individuals and businesses stay organized and financially informed.</p>
          </article>
          <article className="service-card">
            <h2 className="font-display text-2xl text-ink">Our vision</h2>
            <p className="mt-4 leading-relaxed text-muted">To become a trusted service provider for individuals and small businesses seeking reliable tax and bookkeeping support.</p>
          </article>
          <article className="service-card">
            <h2 className="font-display text-2xl text-ink">Our approach</h2>
            <p className="mt-4 leading-relaxed text-muted">We aim to build professional relationships through communication, consistency, and responsible service delivery.</p>
          </article>
        </div>
      </section>
      <section className="bg-forestDeep py-section-sm text-paper">
        <div className="container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <h2 className="font-display text-3xl">Get to know our services.</h2>
          <Link className="button rounded-pill bg-mint text-forestDeep hover:bg-paper" href="/services">Explore services</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
