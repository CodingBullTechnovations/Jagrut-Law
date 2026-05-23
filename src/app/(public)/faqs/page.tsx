import { PageHeader } from "@/components/public/page-header";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import Link from "next/link";
import { FAQS } from "@/lib/public-content/placeholders";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo/schema";

export const metadata = buildMetadata({
  title: "FAQs | Jagrut Law Firm",
  description: "Frequently asked questions about consultations, document safety, and website information for Jagrut Law Firm.",
  canonicalPath: "/faqs",
});

export default function FaqsPage() {
  return (
    <>
      <JsonLd data={[
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "FAQs", path: "/faqs" },
        ]),
        buildFaqSchema(FAQS),
      ]} />
      <PageHeader 
        title="Frequently Asked Questions" 
        subtitle="Clear answers to common inquiries regarding our services."
      />
      
      <section className="jlf-page-content">
        <div className="jlf-container" style={{ maxWidth: "800px" }}>
          <div className="jlf-form" style={{ gap: "var(--space-2xl)" }}>
            {FAQS.map((faq, index) => (
              <div key={index} className="jlf-glass" style={{ padding: "var(--space-xl)" }}>
                <h2 style={{
                  fontFamily: "var(--font-display)", 
                  fontSize: "var(--text-xl)", 
                  color: "var(--color-gold-accent)",
                  marginBottom: "var(--space-md)" 
                }}>
                  {faq.question}
                </h2>
                <p style={{ color: "var(--color-text-secondary)", lineHeight: "1.7" }}>
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
          
          <div style={{ textAlign: "center", marginTop: "var(--space-4xl)" }}>
            <p style={{ color: "var(--color-text-secondary)", marginBottom: "var(--space-lg)" }}>
              Can&apos;t find the answer you&apos;re looking for?
            </p>
            <Link href="/contact" className="jlf-btn jlf-btn--outline">
              Contact Us Directly
            </Link>
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
