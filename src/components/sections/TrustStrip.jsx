import { trustItems } from "@/data/home";

export default function TrustStrip() {
  return (
    <section aria-label="Who Clarivo supports" className="trust-strip">
      <div className="container trust-strip__inner">
        <p className="trust-strip__label">Accounting support<br />for your next step</p>
        <div className="trust-strip__viewport">
          <div className="trust-strip__items">{[0, 1].map((copy) => <div aria-hidden={copy === 1} className="trust-strip__group" key={copy}>{trustItems.map((item, index) => <span className={`trust-strip__item trust-strip__item-${index + 1}`} key={item}>{item}</span>)}</div>)}</div>
        </div>
      </div>
    </section>
  );
}
