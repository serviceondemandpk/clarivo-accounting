"use client";

import Link from "next/link";

export default function ErrorPage({ reset }) {
  return (
    <main className="grid min-h-[70vh] place-items-center bg-canvas px-6 py-20 text-ink">
      <section className="max-w-xl text-center">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="mt-5 font-display text-heading md:text-heading-tablet">We couldn’t load this page.</h1>
        <p className="mt-5 leading-relaxed text-muted">Try loading the page again. If it keeps happening, return to the homepage and try again later.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button className="button button-dark" onClick={() => reset()} type="button">Try again</button>
          <Link className="button border border-line text-ink" href="/">Go to homepage</Link>
        </div>
      </section>
    </main>
  );
}
