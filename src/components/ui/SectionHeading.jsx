export default function SectionHeading({ eyebrow, title, description, centered = false, dark = false, as: Heading = "h2" }) {
  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""} ${dark ? "text-paper" : "text-ink"}`}>
      {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
      <Heading className="font-display text-heading md:text-heading-tablet lg:text-heading-desktop">{title}</Heading>
      {description && <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${centered ? "mx-auto" : ""} ${dark ? "text-white/65" : "text-muted"}`}>{description}</p>}
    </div>
  );
}
