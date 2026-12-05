import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import OptimizedImage from "@/components/ui/OptimizedImage";

export default function Guides({ copy, guides, headingAs: Heading = "h2", actionHref = "/guides", actionLabel }) {
  const titleClass = Heading === "h1" ? "page-title" : "section-title";
  return (
    <section className="section-dark section-space guides-section" id="guides">
      <div className="container"><div className="guides-heading"><div><p className="eyebrow">{copy.eyebrow}</p><Heading className={`mt-5 font-display ${titleClass} text-paper`}>{copy.title[0]}<br /><span>{copy.title[1]}</span></Heading></div><Link className="guides-heading__link" href={actionHref}>{actionLabel ?? copy.action} <ArrowIcon /></Link></div>
        <div className="guide-grid">{guides.map((guide) => <Link aria-label={`Read ${guide.title}`} className="guide-card" href={guide.href} key={guide.title}><div className="guide-card__image"><OptimizedImage alt={guide.alt} className="object-cover" fill sizes="(max-width: 768px) 90vw, 30vw" src={guide.image} /></div><div className="guide-card__copy"><span className="guide-card__category">{guide.category}</span><h3>{guide.title}</h3><span className="guide-card__read-time">{guide.readTime} min read</span></div></Link>)}</div>
      </div>
    </section>
  );
}
