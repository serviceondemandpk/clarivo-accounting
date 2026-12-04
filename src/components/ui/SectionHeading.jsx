export default function SectionHeading({ eyebrow, title, description, centered = false, dark = false, as: Heading = "h2" }) {
  const titleClass = Heading === "h1" ? "page-title" : "section-title";
  return (
    <div className={`section-heading max-w-3xl ${centered ? "mx-auto text-center" : ""} ${dark ? "text-paper" : "text-ink"}`}>
      {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
      <Heading className={`font-display ${titleClass}`}>{Array.isArray(title) ? <>{title[0]}<br /><span className={dark ? "text-white/40" : "text-ink/40"}>{title[1]}</span></> : title}</Heading>
      {description && <p className={`mt-4 max-w-2xl text-base leading-relaxed ${centered ? "mx-auto" : ""} ${dark ? "text-white/65" : "text-muted"}`}>{description}</p>}
    </div>
  );
}
