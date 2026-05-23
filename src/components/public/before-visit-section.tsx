const VISIT_GUIDANCE = [
  "Bring any legal notice or available documents",
  "Note important dates and events",
  "Share correct contact information",
  "Be clear about the issue you want reviewed",
  "Avoid hiding important facts from your counsel",
] as const;

export function BeforeVisitSection() {
  return (
    <section className="jlf-section jlf-before-visit" aria-label="Preparation before visiting Jagrut Law Firm">
      <div className="jlf-container">
        <div className="jlf-section-header">
          <span className="jlf-section-header__label">Before You Visit</span>
          <h2 className="jlf-section-header__title">Prepare for a Clearer Consultation</h2>
          <hr className="jlf-divider" />
          <p className="jlf-section-header__subtitle">
            A short, organized brief helps the firm understand your matter and explain practical next steps.
          </p>
        </div>

        <div className="jlf-before-visit__panel">
          <div className="jlf-before-visit__intro">
            <span className="jlf-section-header__label">Preparation</span>
            <h3>Arrive with the essentials, not a perfect file.</h3>
            <p>
              The first conversation is clearer when dates, notices, and documents are organized before you meet the firm.
            </p>
          </div>
          <ol className="jlf-before-visit__checklist">
            {VISIT_GUIDANCE.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="jlf-before-visit__note">
          This is general preparation guidance only and should not be treated as legal advice for your specific matter.
        </p>
      </div>
    </section>
  );
}
