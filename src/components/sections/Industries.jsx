import { industries } from "@/data/home";
import OptimizedImage from "@/components/ui/OptimizedImage";

export default function Industries() {
  return (
    <section className="section-space section-paper industries-section" id="industries">
      <div className="container">
        <p className="eyebrow">Who we work with</p>
        <h2 className="mt-5 max-w-2xl font-display text-heading md:text-heading-tablet lg:text-heading-desktop text-ink">Accountants who know<br /><span>your industry</span></h2>
        <div className="industry-grid">
          {industries.map((industry) => (
            <article className="industry-card" key={industry.title}>
              <OptimizedImage alt="" className="industry-card__image" fill sizes="(max-width: 768px) 90vw, 30vw" src={industry.image} />
              <div aria-hidden="true" className="industry-card__overlay" />
              <div className="industry-card__copy"><h3>{industry.title}</h3><p>{industry.detail}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
