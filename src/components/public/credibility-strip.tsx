const TRUST_SIGNALS = [
  "Woman-led legal practice",
  "Ahmedabad-based legal support",
  "Civil, criminal, family, property and consumer matters",
  "Confidential consultation",
] as const;

export function CredibilityStrip() {
  return (
    <section className="jlf-credibility-strip" aria-label="Jagrut Law Firm credibility highlights">
      <div className="jlf-container">
        <ul className="jlf-credibility-strip__list">
          {TRUST_SIGNALS.map((signal) => (
            <li key={signal} className="jlf-credibility-strip__item">
              {signal}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
