import OptimizedImage from "@/components/ui/OptimizedImage";
import SectionHeading from "@/components/ui/SectionHeading";
import { milestones } from "@/data/home";

export default function AnnualPlan() {
  return (
    <section className="annual-section section-dark">
      <OptimizedImage alt="" aria-hidden="true" className="annual-section__image" fill sizes="100vw" src="/images/clarivo-office-background.jpg" />
      <div aria-hidden="true" className="annual-section__overlay" />
      <div className="container annual-section__content">
        <SectionHeading eyebrow="Your year with Clarivo" title="Every deadline handled, all twelve months." description="Tax and accounting support continues through the year, with a clear view of the work ahead." dark />
        <ol className="year-grid">{milestones.map((item, index) => <li className="year-item" key={item.month}><span>{item.month}</span><strong>{String(index + 1).padStart(2, "0")}</strong><h3>{item.title}</h3><p>{item.detail}</p></li>)}</ol>
      </div>
    </section>
  );
}
