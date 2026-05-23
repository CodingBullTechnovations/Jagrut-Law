import Link from "next/link";

type PracticeAreaSummary = {
  title: string;
  slug: string;
  summary: string;
  scope?: string;
};

type PracticeDivisionCardProps = {
  area: PracticeAreaSummary;
  index: number;
  ctaLabel?: string;
  headingLevel?: "h2" | "h3";
};

/** Legal-division card used for public practice area previews and listings. */
export function PracticeDivisionCard({
  area,
  index,
  ctaLabel = "View Practice Area",
  headingLevel = "h3",
}: PracticeDivisionCardProps) {
  const divisionNumber = String(index + 1).padStart(2, "0");
  const Heading = headingLevel;

  return (
    <article className="jlf-practice__card">
      <div className="jlf-practice__card-header">
        <span className="jlf-practice__card-number">{divisionNumber}</span>
        <span className="jlf-practice__card-ref">JLF Division</span>
      </div>

      <div className="jlf-practice__card-rule" aria-hidden="true" />

      <Heading className="jlf-practice__card-title">{area.title}</Heading>
      <p className="jlf-practice__card-label">Legal Division</p>
      <p className="jlf-practice__card-text">{area.summary}</p>

      <dl className="jlf-practice__card-meta" aria-label={`${area.title} division details`}>
        <div>
          <dt>Ref</dt>
          <dd>LD-{divisionNumber}</dd>
        </div>
        <div>
          <dt>Scope</dt>
          <dd>{area.scope ?? "Advisory and proceedings"}</dd>
        </div>
      </dl>

      <Link href={`/practice-areas/${area.slug}`} className="jlf-practice__card-link">
        {ctaLabel}
      </Link>
    </article>
  );
}
