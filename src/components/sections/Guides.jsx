import Link from "next/link";
import { guides } from "@/data/home";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import OptimizedImage from "@/components/ui/OptimizedImage";

export default function Guides() {
  return (
    <section className="section-dark section-space guides-section" id="guides">
      <div className="container"><div className="guides-heading"><div><p className="eyebrow">Guides for owners</p><h2 className="mt-5 font-display text-heading md:text-heading-tablet lg:text-heading-desktop text-paper">Plain-English guides<br /><span>for business owners</span></h2></div><Link className="guides-heading__link" href="/services">All services <ArrowIcon /></Link></div>
        <div className="guide-grid">{guides.map((guide) => <article className="guide-card" key={guide.title}><Link href={guide.href}><div className="guide-card__image"><OptimizedImage alt="" className="object-cover" fill sizes="(max-width: 768px) 90vw, 30vw" src={guide.image} /></div><div className="guide-card__copy"><span>{guide.category}</span><h3>{guide.title}</h3><p>{guide.detail}</p><b>Explore <ArrowIcon /></b></div></Link></article>)}</div>
      </div>
    </section>
  );
}
