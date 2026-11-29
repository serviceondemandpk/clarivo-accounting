import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import HeroCarousel from "@/components/sections/HeroCarousel";

export default function Hero() {
  return (
    <section className="hero">
      <HeroCarousel />
      <div className="container hero__content">
        <p className="hero__proof"><span aria-hidden="true" className="hero__proof-mark">C</span> Tax returns <span>·</span> Books <span>·</span> Payroll</p>
        <h1 className="font-display text-display md:text-display-tablet lg:text-display-desktop text-paper">Tax support for<br />small businesses</h1>
        <p className="hero__description">We handle your taxes, books and payroll for one fixed monthly fee.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link className="button button-primary" href="#contact">Request a consultation <ArrowIcon /></Link><Link className="button button-outline-light" href="#services">Explore services</Link></div>
        <p className="hero__footnote">Tax and accounting support for individuals and U.S. small businesses.</p>
      </div>
    </section>
  );
}
