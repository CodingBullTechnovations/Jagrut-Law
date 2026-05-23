import { PageHeader } from "@/components/public/page-header";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { TrustSection } from "@/components/public/trust-section";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";

export const metadata = buildMetadata({
  title: "About | Jagrut Law Firm",
  description: "Learn about Jagrut Law Firm, a woman-led legal practice in India focused on preparation, confidentiality, and structured counsel.",
  canonicalPath: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ])} />
      <PageHeader 
        title="About the Firm" 
        subtitle="A legacy of clarity, preparation, and trust."
      />
      
      <section className="jlf-page-content">
        <div className="jlf-container">
          <div className="jlf-two-column">
            <div className="jlf-rich-text">
              <h2>Our Heritage &amp; Vision</h2>
              <p>
                Jagrut Law Firm was founded on the principle that every legal challenge deserves a strategic, meticulously prepared response. As a woman-led legal practice, we bring a distinct perspective to the complexities of Indian law, balancing assertive advocacy with a deep understanding of our clients&apos; objectives.
              </p>
              <p>
                Our firm operates differently. We believe in complete transparency, rigorous preparation, and providing clear, actionable counsel rather than legal jargon. Whether navigating complex civil litigation, sensitive family matters, or high-stakes corporate disputes, our approach remains consistent: we aim to resolve matters effectively and ethically.
              </p>
              <p>
                Draft firm profile content is included for page-structure review only and must be approved by Jagrut Law Firm before publication.
              </p>

              <h3>Our Core Values</h3>
              <ul>
                <li><strong>Absolute Confidentiality:</strong> Your legal matters are handled with the highest level of discretion.</li>
                <li><strong>Strategic Preparation:</strong> We believe careful preparation is essential to responsible legal representation.</li>
                <li><strong>Clear Communication:</strong> You will always understand the status of your matter, the strategic options available, and the potential outcomes.</li>
                <li><strong>Ethical Practice:</strong> We strictly adhere to the professional standards set by the Bar Council of India.</li>
              </ul>

              <h3>Our Leadership</h3>
              <p>
                Leadership details, team profiles, and experience claims will be published only after approval by Jagrut Law Firm.
              </p>
            </div>
            
            <div>
              <div className="jlf-sidebar jlf-glass" style={{ padding: "var(--space-xl)" }}>
                <h3 style={{ color: "var(--color-gold-accent)", marginBottom: "var(--space-md)" }}>Office Hours</h3>
                <p style={{ color: "var(--color-text-secondary)", marginBottom: "var(--space-sm)" }}>Monday &ndash; Friday</p>
                <p style={{ color: "var(--color-text-primary)", marginBottom: "var(--space-lg)" }}>10:00 AM &ndash; 6:00 PM</p>
                
                <h3 style={{ color: "var(--color-gold-accent)", marginBottom: "var(--space-md)" }}>Consultations</h3>
                <p style={{ color: "var(--color-text-secondary)", marginBottom: "var(--space-lg)" }}>
                  By appointment only. Please contact us to schedule a discussion regarding your legal matter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustSection />
      <ContactCtaSection />
    </>
  );
}
