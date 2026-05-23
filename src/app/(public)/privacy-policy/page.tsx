import { PageHeader } from "@/components/public/page-header";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";

export const metadata = buildMetadata({
  title: "Privacy Policy | Jagrut Law Firm",
  description: "Draft privacy policy for Jagrut Law Firm. This page requires firm approval before publication as final legal copy.",
  canonicalPath: "/privacy-policy",
  noIndex: true,
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Privacy Policy", path: "/privacy-policy" },
      ])} />
      <PageHeader title="Privacy Policy" />
      
      <section className="jlf-page-content">
        <div className="jlf-container" style={{ maxWidth: "800px" }}>
          
          <div className="jlf-draft-notice">
            <p>
              Draft content — requires Jagrut Law Firm approval before publishing.
            </p>
          </div>

          <div className="jlf-rich-text">
            <h2>1. Introduction</h2>
            <p>
              Jagrut Law Firm (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) respects your privacy and is committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.
            </p>

            <h2>2. The Data We Collect About You</h2>
            <p>
              Personal data, or personal information, means information about an individual from which that person can be identified. The website contact form is intended to collect only basic inquiry details.
            </p>
            <ul>
              <li><strong>Identity Data</strong> includes your name.</li>
              <li><strong>Contact Data</strong> includes your email address and phone number.</li>
              <li><strong>Location Data</strong> includes your city or country.</li>
              <li><strong>Inquiry Data</strong> includes your selected legal matter category and short message.</li>
              <li><strong>Technical Data</strong> includes internet protocol (IP) address, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform on the devices you use to access this website.</li>
            </ul>
            <p>
              We do not collect any Special Categories of Personal Data about you through this website (this includes details about your race or ethnicity, religious or philosophical beliefs, sex life, sexual orientation, political opinions, trade union membership, information about your health and genetic and biometric data).
            </p>

            <h2>3. How Is Your Personal Data Collected?</h2>
            <p>
              We use different methods to collect data from and about you including through direct interactions when you fill in our contact forms or correspond with us by post, phone, email or otherwise.
            </p>

            <h2>4. Data Security</h2>
            <p>
              We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.
            </p>

            <h2>5. Contact Details</h2>
            <p>
              Contact details will be published after approval by Jagrut Law Firm.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
