import { PageHeader } from "@/components/public/page-header";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { PracticeDivisionCard } from "@/components/public/practice-division-card";
import { PRACTICE_AREAS } from "@/lib/public-content/placeholders";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { isSupabasePublicConfigured } from "@/lib/supabase/config";
import { getPublishedPracticeAreas } from "@/lib/supabase/public-content";

export const metadata = buildMetadata({
  title: "Practice Areas | Jagrut Law Firm",
  description: "Explore the legal practice areas and services offered by Jagrut Law Firm.",
  canonicalPath: "/practice-areas",
});

async function getPracticeAreaCards() {
  if (!isSupabasePublicConfigured()) {
    return PRACTICE_AREAS;
  }

  try {
    const rows = await getPublishedPracticeAreas();
    return rows.map((row) => ({
      title: row.name,
      slug: row.slug,
      summary: row.summary ?? "Practice area information from Jagrut Law Firm.",
      scope: row.summary ? "Practice area" : "Legal support",
    }));
  } catch {
    return [];
  }
}

export default async function PracticeAreasPage() {
  const practiceAreas = await getPracticeAreaCards();

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Practice Areas", path: "/practice-areas" },
      ])} />
      <PageHeader 
        title="Practice Areas" 
        subtitle="Comprehensive legal counsel across diverse domains of Indian law."
      />
      
      <section className="jlf-page-content">
        <div className="jlf-container">
          {practiceAreas.length > 0 ? (
            <div className="jlf-practice__grid">
              {practiceAreas.map((area, index) => (
                <PracticeDivisionCard
                  key={area.slug}
                  area={area}
                  index={index}
                  headingLevel="h2"
                  ctaLabel="View Practice Area"
                />
              ))}
            </div>
          ) : (
            <div className="jlf-home-empty jlf-glass">
              <h2>No practice areas are currently published</h2>
              <p>Published practice areas will appear here after firm review.</p>
            </div>
          )}
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
