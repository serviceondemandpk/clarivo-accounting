import SiteLayout from "@/components/layout/SiteLayout";
import Link from "next/link";

/** Shared layout for the site's plain-language legal information pages. */
export default function PolicyPage({ eyebrow, title, intro, sections, updated = "November 29, 2026" }) {
  return (
    <SiteLayout>
      <article className="section-paper section-space legal-page">
        <div className="container">
          <header className="max-w-3xl">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-5 font-display text-heading md:text-heading-tablet lg:text-heading-desktop">{title}</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">{intro}</p>
            <p className="mt-5 font-mono text-micro uppercase tracking-compact text-muted">Last updated {updated}</p>
          </header>
          <div className="legal-page__sections">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="font-display text-2xl tracking-tight text-ink">{section.title}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
              </section>
            ))}
          </div>
          <Link className="button button-dark mt-12" href="/#contact">Contact Clarivo Accounting</Link>
        </div>
      </article>
    </SiteLayout>
  );
}
