import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";

export default function FAQs({ copy, faqs }) {
  return (
    <section className="section-dark section-space faq-section" id="faqs">
      <div className="container faq-layout">
        <div><SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} dark /><div className="faq-ask-card"><span className="faq-ask-card__mark">c.</span><p>{copy.prompt}</p><Link href="#contact">{copy.action} <span aria-hidden="true">↗</span></Link></div></div>
        <div className="faq-list">{faqs.map((faq) => <details className="faq-item" key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div>
      </div>
    </section>
  );
}
