import SectionHeading from "@/components/ui/SectionHeading";

export default function ClientNotes({ copy, principles: accountingPrinciples }) {
  return (
    <section className="section-dark section-space client-notes">
      <div className="container">
        <div className="client-notes__intro"><SectionHeading eyebrow={copy.eyebrow} title={copy.title} dark /><p>{copy.description}</p></div>
        <div className="client-notes__grid">{accountingPrinciples.map((item, index) => <article className="client-note" key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </div>
    </section>
  );
}
