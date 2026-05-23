import Link from "next/link";
import { getPublishedSiteSettings } from "@/lib/supabase/public-content";
import type { Tables } from "@/types/supabase";

async function getSettings(): Promise<Tables<"site_settings"> | null> {
  try {
    return await getPublishedSiteSettings();
  } catch {
    return null;
  }
}

/** Site-wide footer. */
export async function Footer() {
  const currentYear = new Date().getFullYear();
  const settings = await getSettings();

  return (
    <footer className="jlf-footer" role="contentinfo">
      <div className="jlf-container">
        <div className="jlf-footer__grid">
          <div>
            <div className="jlf-footer__brand">
              Jagrut<span> Law</span>
            </div>
            <p className="jlf-footer__tagline">
              Woman-led Ahmedabad legal practice focused on clear communication, careful preparation, and confidential matter handling.
            </p>
            {settings?.office_address ? (
              <p className="jlf-footer__registry">{settings.office_address}</p>
            ) : (
              <p className="jlf-footer__registry">Public information desk - JLF</p>
            )}
          </div>

          <div>
            <h2 className="jlf-footer__heading">Firm</h2>
            <nav className="jlf-footer__links" aria-label="Footer firm links">
              <Link href="/about" className="jlf-footer__link">About</Link>
              <Link href="/associates" className="jlf-footer__link">Associates</Link>
              <Link href="/practice-areas" className="jlf-footer__link">Practice Areas</Link>
              <Link href="/contact" className="jlf-footer__link">Contact</Link>
            </nav>
          </div>

          <div>
            <h2 className="jlf-footer__heading">Practice Areas</h2>
            <nav className="jlf-footer__links" aria-label="Footer practice areas">
              <Link href="/practice-areas/family-law" className="jlf-footer__link">Family Law</Link>
              <Link href="/practice-areas/criminal-law" className="jlf-footer__link">Criminal Law</Link>
              <Link href="/practice-areas/bail-matters" className="jlf-footer__link">Bail Matters</Link>
              <Link href="/practice-areas/property-matters" className="jlf-footer__link">Property Matters</Link>
              <Link href="/practice-areas/consumer-disputes" className="jlf-footer__link">Consumer Disputes</Link>
              <Link href="/practice-areas" className="jlf-footer__link">All Practice Areas</Link>
            </nav>
          </div>

          <div>
            <h2 className="jlf-footer__heading">Resources &amp; Notices</h2>
            <nav className="jlf-footer__links" aria-label="Footer resources and legal links">
              <Link href="/blog" className="jlf-footer__link">Legal Resources</Link>
              <Link href="/faqs" className="jlf-footer__link">FAQs</Link>
              <Link href="/privacy-policy" className="jlf-footer__link">Privacy Policy</Link>
              <Link href="/disclaimer" className="jlf-footer__link">Legal Disclaimer</Link>
              {settings?.primary_phone ? <a href={`tel:${settings.primary_phone}`} className="jlf-footer__link">{settings.primary_phone}</a> : null}
              {settings?.primary_email ? <a href={`mailto:${settings.primary_email}`} className="jlf-footer__link">{settings.primary_email}</a> : null}
            </nav>
          </div>
        </div>

        <div className="jlf-footer__bottom">
          <p className="jlf-footer__copyright">
            &copy; {currentYear} Jagrut Law Firm. All rights reserved.
          </p>
          <p className="jlf-footer__disclaimer">
            This website is for general information only and does not constitute legal advice. No advocate-client relationship is formed by visiting this site or submitting an enquiry.
          </p>
        </div>
      </div>
    </footer>
  );
}
