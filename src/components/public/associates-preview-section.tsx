import Image from "next/image";
import Link from "next/link";
import { getPublishedAssociates } from "@/lib/supabase/public-content";
import type { Tables } from "@/types/supabase";

async function getAssociatesPreview(): Promise<Tables<"associates">[]> {
  try {
    const associates = await getPublishedAssociates();
    return associates.slice(0, 4);
  } catch {
    return [];
  }
}

export async function AssociatesPreviewSection() {
  const associates = await getAssociatesPreview();

  if (associates.length === 0) {
    return null;
  }

  return (
    <section className="jlf-section jlf-associates-preview" aria-label="Associates and legal team preview">
      <div className="jlf-container">
        <div className="jlf-section-header">
          <span className="jlf-section-header__label">Associates</span>
          <h2 className="jlf-section-header__title">Associates &amp; Legal Team</h2>
          <hr className="jlf-divider" />
          <p className="jlf-section-header__subtitle">
            Published associate profiles supporting the firm&apos;s legal work and client communication.
          </p>
        </div>

        <div className="jlf-team-preview__list">
          {associates.map((associate) => (
            <article key={associate.id} className="jlf-team-preview__item">
              <Link href={`/associates/${associate.slug}`} className="jlf-team-preview__photo" aria-label={`View ${associate.full_name}`}>
                <Image
                  src={associate.profile_photo}
                  alt={associate.photo_alt_text}
                  fill
                  sizes="72px"
                />
              </Link>
              <div className="jlf-team-preview__body">
                <p className="jlf-team-preview__role">{associate.designation}</p>
                <h3 className="jlf-team-preview__name">
                  <Link href={`/associates/${associate.slug}`}>{associate.full_name}</Link>
                </h3>
                <p className="jlf-team-preview__summary">{associate.short_description}</p>
                <Link href={`/associates/${associate.slug}`} className="jlf-team-preview__link">
                  View Profile &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="jlf-home-section-cta">
          <Link href="/associates" className="jlf-btn jlf-btn--outline">
            View All Associates
          </Link>
        </div>
      </div>
    </section>
  );
}
