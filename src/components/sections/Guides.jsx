import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import OptimizedImage from "@/components/ui/OptimizedImage";

export default function Guides({ copy, guides }) {
  return (
    <section className="section-dark section-space guides-section" id="guides">
      <div className="container"><div className="guides-heading"><div><p className="eyebrow">{copy.eyebrow}</p><h2 className="mt-5 font-display text-heading md:text-heading-tablet lg:text-heading-desktop text-paper">{copy.title[0]}<br /><span>{copy.title[1]}</span></h2></div><Link className="guides-heading__link" href="/services">{copy.action} <ArrowIcon /></Link></div>
        <div className="guide-grid">{guides.map((guide) => <article className="guide-card" key={guide.title}><div className="guide-card__image"><OptimizedImage alt={guide.alt} className="object-cover" fill sizes="(max-width: 768px) 90vw, 30vw" src={guide.image} /></div><div className="guide-card__copy"><span>{guide.category}</span><h3><Link href={guide.href}>{guide.title}</Link></h3><p>{guide.detail}</p><Link href={guide.href}>{`Read ${guide.category.toLowerCase()} guide`} <ArrowIcon /></Link></div></article>)}</div>
      </div>
    </section>
  );
}
