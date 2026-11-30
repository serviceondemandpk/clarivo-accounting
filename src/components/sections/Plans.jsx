import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowIcon, CheckIcon } from "@/components/ui/ArrowIcon";

function PlanCard({ plan, index, copy }) {
  return (
    <article className={`plan-card ${index === 1 ? "plan-card-featured" : ""}`}>
      <span className="plan-card__eyebrow">{plan.name}</span>
      {index === 1 && <span className="plan-card__badge">{copy.featuredLabel}</span>}
      <p className="plan-card__description">{plan.description}</p>
      <p className="plan-card__price">{copy.price}</p>
      <span className="plan-card__caption">{copy.feeNote}</span>
      <ul>{plan.services.map((service) => <li key={service}><CheckIcon />{service}</li>)}</ul>
      <Link className="button button-primary plan-card__cta" href="/#contact">Discuss {plan.name} <ArrowIcon /></Link>
    </article>
  );
}

export default function Plans({ copy, plans: servicePlans }) {
  return (
    <section className="plans-section section-dark" id="plans">
      <div className="container"><SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} dark />
        <div className="plan-grid">{servicePlans.map((plan, index) => <PlanCard copy={copy} index={index} key={plan.name} plan={plan} />)}</div>
        <div className="plan-addons"><span>{copy.addOnsLabel}</span><p>{copy.addOns.map((item, index) => <span key={item}>{index > 0 && <i />} {item}</span>)}</p></div>
      </div>
    </section>
  );
}
