import Link from "next/link";
import ContactHero from "@/components/sections/ContactHero";
import SiteLayout from "@/components/layout/SiteLayout";

export const metadata = {
  title: "Page Not Found | Clarivo Accounting LLC",
  description: "The page you requested could not be found. Browse Clarivo Accounting LLC services or practical tax and bookkeeping guides.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteLayout>
      <section className="grid min-h-[72vh] place-items-center bg-forestDeep px-6 pb-16 pt-32 text-paper sm:px-10">
        <div className="max-w-2xl text-center">
          <p className="eyebrow text-mint">404</p>
          <h1 className="page-title mt-6 text-[clamp(2.75rem,6vw,4.5rem)] leading-[1.04]">
            <span className="block">This page moved</span>
            <span className="block text-white/45">or never existed</span>
          </h1>
          <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            The link may be old, or the page may have a new address. These are good places to start.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link className="button button-primary min-h-14 px-7 text-sm" href="/">Back to home</Link>
            <Link className="button min-h-14 bg-surface px-7 text-sm text-paper hover:bg-white/10" href="/guides">Read our guides</Link>
          </div>
        </div>
      </section>
      <ContactHero />
    </SiteLayout>
  );
}
