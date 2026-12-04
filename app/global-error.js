"use client";

import Link from "next/link";
import ContactHero from "@/components/sections/ContactHero";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { homeCopy } from "@/data/mock/home";
import { servicePages } from "@/data/mock/servicePages";

const footerServices = servicePages.map(({ name, slug }) => ({ title: name, slug }));

export default function GlobalError() {
  return (
    <html lang="en">
      <body className="min-h-screen bg-forestDeep font-sans text-paper antialiased">
        <Header />
        <main>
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
        </main>
        <Footer copy={homeCopy.footer} services={footerServices} />
      </body>
    </html>
  );
}
