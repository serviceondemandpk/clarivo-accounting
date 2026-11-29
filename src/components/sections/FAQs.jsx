import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { faqs } from "@/data/home";

export default function FAQs() {
  return (
    <section className="section-dark section-space faq-section" id="faqs">
      <div className="container faq-layout">
        <div><SectionHeading eyebrow="FAQ" title="Questions we hear every week." description="Can't find your answer? Ask us directly and we will point you in the right direction." dark /><div className="faq-ask-card"><span className="faq-ask-card__mark">c.</span><p>A question about your tax or accounting needs?</p><Link href="#contact">Ask for a callback <span aria-hidden="true">↗</span></Link></div></div>
        <div className="faq-list">{faqs.map((faq) => <details className="faq-item" key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div>
      </div>
    </section>
  );
}
