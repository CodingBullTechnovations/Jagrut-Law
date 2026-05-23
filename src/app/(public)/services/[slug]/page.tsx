import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/public/page-header";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { getPracticeAreaBySlug, PRACTICE_AREAS } from "@/lib/public-content/placeholders";
import { isValidSlug } from "@/lib/validations/slug";

type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return PRACTICE_AREAS.filter((service) => isValidSlug(service.slug)).map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = isValidSlug(slug) ? getPracticeAreaBySlug(slug) : undefined;

  if (!service) {
    return buildMetadata({
      title: "Service Not Found | Jagrut Law Firm",
      canonicalPath: "/services",
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${service.title} | Jagrut Law Firm`,
    description: service.summary,
    canonicalPath: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = isValidSlug(slug) ? getPracticeAreaBySlug(slug) : undefined;

  if (!service) {
    notFound();
  }

  const relatedServices = PRACTICE_AREAS.filter((area) => area.slug !== service.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.title, path: `/services/${service.slug}` },
      ])} />
      <PageHeader title={service.title} subtitle={service.summary} />

      <section className="jlf-page-content">
        <div className="jlf-container">
          <div className="jlf-two-column">
            <article className="jlf-rich-text">
              <h2>Draft Service Overview</h2>
              <p>{service.detail}</p>
              <p>
                This page does not create an advocate-client relationship and should not be treated as legal advice.
                Matter-specific guidance requires a formal consultation and review by qualified legal counsel.
              </p>
            </article>

            <aside className="jlf-sidebar" aria-label="Related services">
              <div className="jlf-glass" style={{ padding: "var(--space-xl)", marginBottom: "var(--space-xl)" }}>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", marginBottom: "var(--space-md)" }}>
                  Need Counsel?
                </h2>
                <p style={{ color: "var(--color-text-secondary)", fontSize: "var(--text-sm)", lineHeight: "1.6", marginBottom: "var(--space-lg)" }}>
                  Request a consultation to discuss whether the firm can assist with your matter.
                </p>
                <Link href="/contact" className="jlf-btn jlf-btn--primary" style={{ width: "100%" }}>
                  Request Consultation
                </Link>
              </div>

              <div>
                <h2 style={{ color: "var(--color-gold-accent)", fontSize: "var(--text-sm)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "var(--space-md)" }}>
                  Other Practice Areas
                </h2>
                <ul style={{ display: "flex", flexDirection: "column", gap: "var(--space-sm)" }}>
                  {relatedServices.map((area) => (
                    <li key={area.slug}>
                      <Link href={`/services/${area.slug}`} style={{ color: "var(--color-text-secondary)", fontSize: "var(--text-sm)", display: "block", padding: "0.5rem 0", borderBottom: "1px solid var(--color-border-subtle)" }}>
                        {area.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
