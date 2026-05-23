import Link from "next/link";
import { getPublishedSiteSettings } from "@/lib/supabase/public-content";
import type { Tables } from "@/types/supabase";

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

function getWhatsAppHref(phone?: string | null): string | null {
  if (!phone) return null;
  const digits = digitsOnly(phone);
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}`;
}

async function getSettings(): Promise<Tables<"site_settings"> | null> {
  try {
    return await getPublishedSiteSettings();
  } catch {
    return null;
  }
}

/** Contact CTA section. */
export async function ContactCtaSection() {
  const settings = await getSettings();
  const phone = settings?.primary_phone ?? null;
  const whatsappHref = getWhatsAppHref(phone);

  return (
    <section id="contact-cta" className="jlf-section jlf-contact-cta" aria-label="Contact call to action">
      <div className="jlf-container">
        <div className="jlf-contact-cta__inner">
          <h2 className="jlf-contact-cta__title">Need Legal Guidance?</h2>
          <p className="jlf-contact-cta__text">
            Speak with Jagrut Law Firm for clear next steps, document review guidance, and confidential matter assessment.
          </p>
          <div className="jlf-contact-cta__actions">
            {phone ? (
              <a href={`tel:${phone}`} className="jlf-btn jlf-btn--primary">
                Call Now
              </a>
            ) : null}
            {whatsappHref ? (
              <Link href={whatsappHref} target="_blank" rel="noreferrer" className="jlf-btn jlf-btn--outline">
                WhatsApp
              </Link>
            ) : null}
            <Link href="/contact" className={phone ? "jlf-btn jlf-btn--outline" : "jlf-btn jlf-btn--primary"}>
              Send Enquiry
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
