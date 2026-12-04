import OptimizedImage from "@/components/ui/OptimizedImage";

export default function Industries({ copy, industries }) {
  return (
    <section className="section-space section-paper industries-section" id="industries">
      <div className="container">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 className="section-title industries-section__heading mt-3 max-w-2xl font-display">{copy.title[0]}<br /><span>{copy.title[1]}</span></h2>
        <div className="industry-grid">
          {industries.map((industry) => (
            <article className="industry-card" key={industry.title}>
              <OptimizedImage alt={industry.alt} className="industry-card__image" fill sizes="(max-width: 768px) 90vw, 30vw" src={industry.image} />
              <div aria-hidden="true" className="industry-card__overlay" />
              <div className="industry-card__copy"><h3>{industry.title}</h3><p>{industry.detail}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
