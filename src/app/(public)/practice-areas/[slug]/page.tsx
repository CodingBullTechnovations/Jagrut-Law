import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/public/page-header";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { getPracticeAreaBySlug, PRACTICE_AREAS } from "@/lib/public-content/placeholders";
import { isSupabasePublicConfigured } from "@/lib/supabase/config";
import { getPublishedPracticeAreaBySlug, getPublishedPracticeAreas } from "@/lib/supabase/public-content";
import { isValidSlug } from "@/lib/validations/slug";
import type { Tables } from "@/types/supabase";

type PracticeAreaDetailPageProps = {
  params: Promise<{ slug: string }>;
};

type PracticeAreaView = {
  title: string;
  slug: string;
  summary: string;
  detail: string;
  image?: string | null;
  imageAlt?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  ogTitle?: string | null;
  ogDescription?: string | null;
  ogImage?: string | null;
  ogImageAlt?: string | null;
};

type RelatedPracticeArea = {
  title: string;
  slug: string;
};

function fromDb(row: Tables<"practice_areas">): PracticeAreaView {
  return {
    title: row.name,
    slug: row.slug,
    summary: row.summary ?? "Practice area information from Jagrut Law Firm.",
    detail: row.content ?? row.summary ?? "Practice area details will be updated after firm review.",
    image: row.featured_image,
    imageAlt: row.featured_image_alt,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    ogTitle: row.og_title,
    ogDescription: row.og_description,
    ogImage: row.og_image,
    ogImageAlt: row.og_image_alt,
  };
}

async function loadPracticeArea(slug: string): Promise<PracticeAreaView | null> {
  if (!isSupabasePublicConfigured()) {
    const fallback = getPracticeAreaBySlug(slug);
    if (!fallback) return null;
    return {
      title: fallback.title,
      slug: fallback.slug,
      summary: fallback.summary,
      detail: fallback.detail,
    };
  }

  try {
    const row = await getPublishedPracticeAreaBySlug(slug);
    if (row) return fromDb(row);
  } catch {
    return null;
  }

  return null;
}

async function loadRelatedPracticeAreas(currentSlug: string): Promise<RelatedPracticeArea[]> {
  if (!isSupabasePublicConfigured()) {
    return PRACTICE_AREAS.filter((item) => item.slug !== currentSlug).slice(0, 4);
  }

  try {
    const rows = await getPublishedPracticeAreas();
    return rows
      .filter((item) => item.slug !== currentSlug)
      .slice(0, 4)
      .map((item) => ({ title: item.name, slug: item.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: PracticeAreaDetailPageProps) {
  const { slug } = await params;

  if (!isValidSlug(slug)) {
    return buildMetadata({
      title: "Practice Area Not Found | Jagrut Law Firm",
      canonicalPath: "/practice-areas",
      noIndex: true,
    });
  }

  const area = await loadPracticeArea(slug);

  if (!area) {
    return buildMetadata({
      title: "Practice Area Not Found | Jagrut Law Firm",
      canonicalPath: "/practice-areas",
      noIndex: true,
    });
  }

  return buildMetadata({
    title: area.seoTitle ?? `${area.title} | Jagrut Law Firm`,
    description: area.seoDescription ?? area.summary,
    canonicalPath: `/practice-areas/${area.slug}`,
    ogTitle: area.ogTitle ?? area.seoTitle ?? `${area.title} | Jagrut Law Firm`,
    ogDescription: area.ogDescription ?? area.seoDescription ?? area.summary,
    ogImage: area.ogImage ?? area.image ?? undefined,
    ogImageAlt: area.ogImageAlt ?? area.imageAlt ?? undefined,
  });
}

export async function generateStaticParams() {
  if (!isSupabasePublicConfigured()) {
    return PRACTICE_AREAS.filter((area) => isValidSlug(area.slug)).map((area) => ({ slug: area.slug }));
  }

  try {
    const rows = await getPublishedPracticeAreas();
    if (rows.length > 0) return rows.filter((row) => isValidSlug(row.slug)).map((row) => ({ slug: row.slug }));
  } catch {
    return [];
  }

  return [];
}

export default async function PracticeAreaDetailPage({ params }: PracticeAreaDetailPageProps) {
  const { slug } = await params;

  if (!isValidSlug(slug)) {
    notFound();
  }

  const area = await loadPracticeArea(slug);

  if (!area) {
    notFound();
  }

  const related = await loadRelatedPracticeAreas(area.slug);

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Practice Areas", path: "/practice-areas" },
        { name: area.title, path: `/practice-areas/${area.slug}` },
      ])} />
      <PageHeader title={area.title} subtitle={area.summary} />

      <section className="jlf-page-content">
        <div className="jlf-container">
          <div className="jlf-two-column">
            <article className="jlf-rich-text">
              <h2>{area.title} Overview</h2>
              <p>{area.detail}</p>
              <p>
                This page is general information only and does not constitute legal advice. Matter-specific guidance requires consultation and review by qualified legal counsel.
              </p>
            </article>

            <aside className="jlf-sidebar" aria-label="Related practice areas">
              <div className="jlf-glass" style={{ padding: "var(--space-xl)", marginBottom: "var(--space-xl)" }}>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", marginBottom: "var(--space-md)" }}>
                  Need Legal Guidance?
                </h2>
                <p style={{ color: "var(--color-text-secondary)", fontSize: "var(--text-sm)", lineHeight: "1.6", marginBottom: "var(--space-lg)" }}>
                  Contact the firm to discuss whether your matter can be reviewed.
                </p>
                <Link href="/contact" className="jlf-btn jlf-btn--primary" style={{ width: "100%" }}>
                  Request Consultation
                </Link>
              </div>

              <h2 style={{ color: "var(--color-gold-accent)", fontSize: "var(--text-sm)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "var(--space-md)" }}>
                Other Practice Areas
              </h2>
              <ul style={{ display: "flex", flexDirection: "column", gap: "var(--space-sm)" }}>
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/practice-areas/${item.slug}`} style={{ color: "var(--color-text-secondary)", fontSize: "var(--text-sm)", display: "block", padding: "0.5rem 0", borderBottom: "1px solid var(--color-border-subtle)" }}>
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
