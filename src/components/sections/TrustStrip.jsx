
export default function TrustStrip({ copy, tools: businessTools }) {
  return (
    <section aria-label={copy.label} className="trust-strip">
      <div className="container trust-strip__inner">
        <p className="trust-strip__label">{copy.label}</p>
        <div aria-label={copy.label} className="trust-strip__viewport" role="group">
          <div className="trust-strip__marquee">
            {[false, true].map((isDuplicate) => (
              <ul aria-hidden={isDuplicate} className="trust-strip__group" key={String(isDuplicate)}>
                {businessTools.map((tool) => (
                  <li className="trust-strip__item" key={tool.name}>
                    {tool.mark && <span aria-hidden="true" className={`trust-strip__mark trust-strip__mark--${tool.name.toLowerCase()}`}>{tool.mark}</span>}
                    <span>{tool.name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
