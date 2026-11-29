import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowIcon, CheckIcon } from "@/components/ui/ArrowIcon";
import { servicePlans } from "@/data/home";

function PlanCard({ plan, index }) {
  return (
    <article className={`plan-card ${index === 1 ? "plan-card-featured" : ""}`}>
      <span className="plan-card__eyebrow">{plan.name}</span>
      <p className="plan-card__description">{plan.description}</p>
      <p className="plan-card__price">Custom scope</p>
      <span className="plan-card__caption">Fee discussed before work begins</span>
      <ul>{plan.services.map((service) => <li key={service}><CheckIcon />{service}</li>)}</ul>
      <Link className="button button-primary plan-card__cta" href="/#contact">Request a callback <ArrowIcon /></Link>
    </article>
  );
}

export default function Plans() {
  return (
    <section className="plans-section section-dark" id="plans">
      <div className="container"><SectionHeading eyebrow="Pricing" title="Simple service plans." description="Choose what fits your business. We will confirm the service scope and fee with you before beginning." dark />
        <div className="plan-grid">{servicePlans.map((plan, index) => <PlanCard index={index} key={plan.name} plan={plan} />)}</div>
        <div className="plan-addons"><span>MORE SUPPORT</span><p>Quarterly tax estimates <i /> Catch-up bookkeeping <i /> Payroll tax filing support</p></div>
      </div>
    </section>
  );
}
