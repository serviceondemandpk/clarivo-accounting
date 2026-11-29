import SectionHeading from "@/components/ui/SectionHeading";
import { accountingPrinciples } from "@/data/home";

export default function ClientNotes() {
  return (
    <section className="section-dark section-space client-notes">
      <div className="container">
        <div className="client-notes__intro"><SectionHeading eyebrow="The Clarivo difference" title="Clear answers for the work behind your business." dark /><p>Thoughtful tax and accounting support starts with practical communication and a good understanding of your goals.</p></div>
        <div className="client-notes__grid">{accountingPrinciples.map((item, index) => <article className="client-note" key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </div>
    </section>
  );
}
