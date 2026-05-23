import { HeroSection } from "@/components/public/hero";
import { CredibilityStrip } from "@/components/public/credibility-strip";
import { TrustSection } from "@/components/public/trust-section";
import { PracticeAreasSection } from "@/components/public/practice-areas-section";
import { ConsultLawyerSection } from "@/components/public/consult-lawyer-section";
import { AboutSection } from "@/components/public/about-section";
import { FounderPreviewSection } from "@/components/public/founder-preview-section";
import { AssociatesPreviewSection } from "@/components/public/associates-preview-section";
import { ResourcesSection } from "@/components/public/resources-section";
import { BeforeVisitSection } from "@/components/public/before-visit-section";
import { TestimonialsSection } from "@/components/public/testimonials-section";
import { FaqSection } from "@/components/public/faq-section";
import { LocationSection } from "@/components/public/location-section";
import { ContactCtaSection } from "@/components/public/contact-cta-section";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Jagrut Law Firm | Ahmedabad Legal Services",
  description: "Jagrut Law Firm provides confidential legal consultation and representation for family, civil, criminal, property, consumer, cheque bounce, bail, and documentation matters in Ahmedabad.",
  canonicalPath: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CredibilityStrip />
      <TrustSection />
      <PracticeAreasSection />
      <ConsultLawyerSection />
      <AboutSection />
      <FounderPreviewSection />
      <AssociatesPreviewSection />
      <ResourcesSection />
      <BeforeVisitSection />
      <TestimonialsSection />
      <FaqSection />
      <LocationSection />
      <ContactCtaSection />
    </>
  );
}
