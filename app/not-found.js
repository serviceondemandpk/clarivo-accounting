import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";

export const metadata = {
  title: "Page Not Found",
  description: "The page you requested could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteLayout>
      <section className="grid min-h-[65vh] place-items-center bg-canvas px-6 py-20 text-ink">
        <div className="max-w-xl text-center">
          <p className="eyebrow">404 · Page not found</p>
          <h1 className="mt-5 font-display text-heading md:text-heading-tablet">This page isn’t here.</h1>
          <p className="mt-5 leading-relaxed text-muted">The link may be out of date, or the page may have moved.</p>
          <Link className="button button-dark mt-8" href="/">Back to homepage</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
