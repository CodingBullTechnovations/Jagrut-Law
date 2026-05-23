import Link from "next/link";

const CONSULT_REASONS = [
  "You received a legal notice",
  "A family dispute needs legal direction",
  "A cheque has bounced",
  "A property dispute has started",
  "You need bail-related legal support",
  "You want marriage registration guidance",
  "You have a consumer complaint",
] as const;

export function ConsultLawyerSection() {
  return (
    <section className="jlf-section jlf-guidance" aria-label="When to consult a lawyer">
      <div className="jlf-container">
        <div className="jlf-guidance__inner jlf-glass">
          <div>
            <span className="jlf-section-header__label">When to Seek Guidance</span>
            <h2 className="jlf-guidance__title">When Should You Consult a Lawyer?</h2>
            <p className="jlf-guidance__text">
              Early legal direction can help you understand the process, preserve important documents, and avoid avoidable mistakes. This guidance is general and does not replace matter-specific legal advice.
            </p>
            <Link href="/contact" className="jlf-btn jlf-btn--primary">
              Request Consultation
            </Link>
          </div>
          <ul className="jlf-guidance__list">
            {CONSULT_REASONS.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
