const PROCESS_STEPS = [
  {
    kicker: "Step 01",
    title: "Understand the Matter",
    text: "The firm first reviews the basic facts, urgency, parties involved, and the outcome you are seeking.",
  },
  {
    kicker: "Step 02",
    title: "Review Available Documents",
    text: "Relevant notices, agreements, messages, orders, and identity details are assessed before advising next steps.",
  },
  {
    kicker: "Step 03",
    title: "Explain Legal Options",
    text: "You receive process-oriented guidance on available legal routes, limitations, and practical considerations.",
  },
  {
    kicker: "Step 04",
    title: "Prepare Representation",
    text: "Drafts, replies, applications, or representations are prepared according to the matter and forum requirements.",
  },
  {
    kicker: "Step 05",
    title: "Proceed with Clarity",
    text: "The matter proceeds with clear communication, confidentiality, and responsible legal preparation.",
  },
] as const;

/** Legal process section with institutional pillars. */
export function TrustSection() {
  return (
    <section id="trust" className="jlf-section jlf-trust" aria-label="How Jagrut Law Firm handles legal matters">
      <div className="jlf-container">
        <div className="jlf-section-header">
          <span className="jlf-section-header__label">Legal Process</span>
          <h2 className="jlf-section-header__title">How We Handle Legal Matters</h2>
          <hr className="jlf-divider" />
          <p className="jlf-section-header__subtitle">
            A disciplined process built around confidentiality, document review, clear options, and careful representation.
          </p>
        </div>

        <div className="jlf-trust__grid jlf-trust__grid--process">
          {PROCESS_STEPS.map((step) => (
            <div key={step.title} className="jlf-trust__item">
              <span className="jlf-trust__item-kicker">{step.kicker}</span>
              <h3 className="jlf-trust__item-title">{step.title}</h3>
              <p className="jlf-trust__item-text">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
