import Image from "next/image";
import Link from "next/link";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { PageHeader } from "@/components/public/page-header";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { getPublishedAssociates } from "@/lib/supabase/public-content";
import type { Tables } from "@/types/supabase";

export const metadata = buildMetadata({
  title: "Associates | Jagrut Law Firm",
  description: "Meet the published associates supporting Jagrut Law Firm matters across selected practice areas.",
  canonicalPath: "/associates",
});

async function loadAssociates(): Promise<{
  associates: Tables<"associates">[];
  loadError: boolean;
}> {
  try {
    return {
      associates: await getPublishedAssociates(),
      loadError: false,
    };
  } catch {
    return {
      associates: [],
      loadError: true,
    };
  }
}

export default async function AssociatesListingPage() {
  const { associates, loadError } = await loadAssociates();

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Associates", path: "/associates" },
      ])} />
      <PageHeader
        title="Associates"
        subtitle="Profiles of associates supporting structured legal counsel and client representation."
      />

      <section className="jlf-page-content">
        <div className="jlf-container">
          {loadError ? (
            <div className="jlf-associates-empty jlf-glass">
              <h2>Unable to load associates</h2>
              <p>Associate profiles are temporarily unavailable. Please contact the firm directly if you need assistance.</p>
            </div>
          ) : associates.length === 0 ? (
            <div className="jlf-associates-empty jlf-glass">
              <h2>No associates published yet</h2>
              <p>Associate profiles will appear here after they are reviewed and published by the firm.</p>
            </div>
          ) : (
            <div className="jlf-associates-grid">
              {associates.map((associate) => (
                <article key={associate.id} className="jlf-associate-card jlf-glass">
                  <Link href={`/associates/${associate.slug}`} className="jlf-associate-card__media" aria-label={`View ${associate.full_name}`}>
                    <Image
                      src={associate.profile_photo}
                      alt={associate.photo_alt_text}
                      fill
                      sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    />
                  </Link>
                  <div className="jlf-associate-card__body">
                    <p className="jlf-associate-card__role">{associate.designation}</p>
                    <h2>
                      <Link href={`/associates/${associate.slug}`}>{associate.full_name}</Link>
                    </h2>
                    <p className="jlf-associate-card__summary">{associate.short_description}</p>
                    {associate.practice_focus.length > 0 ? (
                      <div className="jlf-associate-tags" aria-label="Practice focus">
                        {associate.practice_focus.slice(0, 4).map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    ) : null}
                    <Link href={`/associates/${associate.slug}`} className="jlf-associate-card__link">
                      View Profile &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
