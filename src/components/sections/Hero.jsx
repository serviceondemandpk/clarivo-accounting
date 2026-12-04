import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import HeroCarousel from "@/components/sections/HeroCarousel";

export default function Hero({ copy, slides }) {
  return (
    <section className="hero">
      <HeroCarousel slides={slides} />
      <div className="container hero__content">
        <p className="hero__proof"><span aria-hidden="true" className="hero__proof-mark">C</span> {copy.proof.map((item, index) => <span key={item}>{index > 0 && <span aria-hidden="true">·</span>} {item}</span>)}</p>
        <h1 className="page-title text-paper">{copy.title[0]}<br />{copy.title[1]}</h1>
        <p className="hero__description">{copy.description}</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link className="button button-primary" href="/contact-us">{copy.primaryAction} <ArrowIcon /></Link><Link className="button button-outline-light" href="/contact-us">{copy.secondaryAction}</Link></div>
        <p className="hero__footnote">{copy.footnote}</p>
      </div>
    </section>
  );
}
