import Link from "next/link";
import { PageHeader } from "@/components/public/page-header";
import { ContactFormUI } from "@/components/public/contact-form-ui";
import { JsonLd } from "@/components/seo/json-ld";
import { JAGRUT_LAW_LOCATION } from "@/lib/public-content/location";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildLocalLegalServiceSchema } from "@/lib/seo/schema";
import { getPublishedSiteSettings } from "@/lib/supabase/public-content";
import type { Tables } from "@/types/supabase";

export const metadata = buildMetadata({
  title: "Contact | Jagrut Law Firm",
  description: "Contact Jagrut Law Firm in Navrangpura, Ahmedabad to request a legal consultation. Please do not submit confidential documents or sensitive legal files through the website.",
  canonicalPath: "/contact",
});

async function getSettings(): Promise<Tables<"site_settings"> | null> {
  try {
    return await getPublishedSiteSettings();
  } catch {
    return null;
  }
}

export default async function ContactPage() {
  const settings = await getSettings();
  const address = settings?.office_address?.trim() || JAGRUT_LAW_LOCATION.address;
  const phone = settings?.primary_phone ?? null;
  const email = settings?.primary_email ?? null;

  return (
    <>
      <JsonLd data={[
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]),
        buildLocalLegalServiceSchema(),
      ]} />
      <PageHeader 
        title="Contact Us" 
        subtitle="Schedule a consultation to discuss your legal matter."
      />
      
      <section className="jlf-page-content">
        <div className="jlf-container">
          <div className="jlf-two-column">
            
            {/* Form Column */}
            <div className="jlf-glass" style={{ padding: "var(--space-2xl)" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-3xl)", marginBottom: "var(--space-xl)" }}>
                Request a Consultation
              </h2>
              <ContactFormUI />
            </div>
            
            {/* Info Column */}
            <div>
              <div className="jlf-sidebar">
                <div style={{ marginBottom: "var(--space-3xl)" }}>
                  <h3 style={{ color: "var(--color-gold-accent)", marginBottom: "var(--space-md)", fontSize: "var(--text-lg)" }}>
                    Our Office
                  </h3>
                  <p style={{ color: "var(--color-text-secondary)", lineHeight: "1.7", marginBottom: "var(--space-md)" }}>
                    {address}
                  </p>
                  <Link href={JAGRUT_LAW_LOCATION.mapUrl} target="_blank" rel="noreferrer" className="jlf-btn jlf-btn--outline">
                    Open in Google Maps
                  </Link>
                </div>

                <div style={{ marginBottom: "var(--space-3xl)" }}>
                  <h3 style={{ color: "var(--color-gold-accent)", marginBottom: "var(--space-md)", fontSize: "var(--text-lg)" }}>
                    Direct Contact
                  </h3>
                  {phone ? (
                    <p style={{ color: "var(--color-text-secondary)", fontSize: "var(--text-sm)", marginBottom: "var(--space-sm)" }}>
                      <a href={`tel:${phone}`}>{phone}</a>
                    </p>
                  ) : null}
                  {email ? (
                    <p style={{ color: "var(--color-text-secondary)", fontSize: "var(--text-sm)" }}>
                      <a href={`mailto:${email}`}>{email}</a>
                    </p>
                  ) : null}
                  {!phone && !email ? (
                    <p style={{ color: "var(--color-text-secondary)", fontSize: "var(--text-sm)" }}>
                      Use the enquiry form to contact the firm.
                    </p>
                  ) : null}
                </div>

                <div className="jlf-glass" style={{ padding: "var(--space-lg)", borderLeft: "3px solid var(--color-gold-accent)" }}>
                  <h4 style={{ color: "var(--color-gold-accent)", fontSize: "var(--text-sm)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "var(--space-sm)" }}>
                    Important Notice
                  </h4>
                  <p style={{ color: "var(--color-text-muted)", fontSize: "var(--text-xs)", lineHeight: "1.6" }}>
                    Submitting this form does not establish an advocate-client relationship. Please do not submit confidential information or sensitive documents through this form.
                  </p>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
}
