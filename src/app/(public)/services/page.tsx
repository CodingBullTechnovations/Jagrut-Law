import { PageHeader } from "@/components/public/page-header";
import { PracticeDivisionCard } from "@/components/public/practice-division-card";
import { buildMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/json-ld";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { PRACTICE_AREAS } from "@/lib/public-content/placeholders";

export const metadata = buildMetadata({
  title: "Services | Jagrut Law Firm",
  description: "Review draft legal service overviews for Jagrut Law Firm. Final service descriptions require firm approval before publication.",
  canonicalPath: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
      ])} />
      <PageHeader title="Services" subtitle="Draft service overviews pending firm review and approval." />

      <section className="jlf-page-content">
        <div className="jlf-container">
          <div className="jlf-practice__grid">
            {PRACTICE_AREAS.map((service, index) => (
              <PracticeDivisionCard
                key={service.slug}
                area={service}
                index={index}
                headingLevel="h2"
                ctaLabel="View Draft Overview"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
