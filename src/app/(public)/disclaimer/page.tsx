import { PageHeader } from "@/components/public/page-header";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";

export const metadata = buildMetadata({
  title: "Disclaimer | Jagrut Law Firm",
  description: "Draft legal disclaimer for Jagrut Law Firm. This page requires firm approval before publication as final legal copy.",
  canonicalPath: "/disclaimer",
  noIndex: true,
});

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Disclaimer", path: "/disclaimer" },
      ])} />
      <PageHeader title="Legal Disclaimer" />
      
      <section className="jlf-page-content">
        <div className="jlf-container" style={{ maxWidth: "800px" }}>
          
          <div className="jlf-draft-notice">
            <p>
              Draft content — requires Jagrut Law Firm approval before publishing.
            </p>
          </div>

          <div className="jlf-rich-text">
            <p>
              The rules of the Bar Council of India prohibit law firms from soliciting work or advertising in any manner. By clicking on &quot;I Agree&quot; or by accessing this website (www.jagrutlaw.com), the user fully accepts that you are seeking information of your own accord and volition and that no form of solicitation has taken place by the Firm or its members.
            </p>
            <p>
              The information provided under this website is solely available at your request for information purposes only. It should not be interpreted as soliciting or advertisement. The firm is not liable for any consequence of any action taken by the user relying on material/information provided under this website.
            </p>
            <p>
              In cases where the user has any legal issues, he/she in all cases must seek independent legal advice. The content of this website is the Intellectual Property of Jagrut Law Firm.
            </p>
            
            <h2>No Advocate-Client Relationship</h2>
            <p>
              Transmission, receipt or use of this website does not constitute or create an advocate-client relationship. No recipients of content from this website should act, or refrain from acting, based upon any or all of the contents of this site.
            </p>

            <h2>Accuracy of Information</h2>
            <p>
              While every effort has been made to ensure the accuracy of the information presented on this website, Jagrut Law Firm assumes no responsibility for any errors or omissions. The law is constantly changing and the information may not be complete or accurate depending on your particular legal issue.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
