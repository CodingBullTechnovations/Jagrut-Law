import Link from "next/link";
import { JAGRUT_LAW_LOCATION } from "@/lib/public-content/location";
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

export async function LocationSection() {
  const settings = await getSettings();
  const phone = settings?.primary_phone ?? null;
  const email = settings?.primary_email ?? null;
  const address = settings?.office_address?.trim() || JAGRUT_LAW_LOCATION.address;
  const whatsappHref = getWhatsAppHref(phone);

  return (
    <section className="jlf-section jlf-location" aria-label="Visit Jagrut Law Firm">
      <div className="jlf-container">
        <div className="jlf-location__inner jlf-glass">
          <div>
            <span className="jlf-section-header__label">Location &amp; Contact</span>
            <h2 className="jlf-location__title">Visit Jagrut Law Firm</h2>
            <p className="jlf-location__text">
              The firm is located in Navrangpura, Ahmedabad. Use the map link for directions before visiting.
            </p>
            <div className="jlf-location__actions">
              <Link href={JAGRUT_LAW_LOCATION.mapUrl} target="_blank" rel="noreferrer" className="jlf-btn jlf-btn--primary">
                Get Directions
              </Link>
              <Link href={JAGRUT_LAW_LOCATION.mapUrl} target="_blank" rel="noreferrer" className="jlf-btn jlf-btn--outline">
                Open in Google Maps
              </Link>
            </div>
          </div>
          <div className="jlf-location__right">
            <div className="jlf-location__details">
              <div>
                <span>Firm Name</span>
                <p>Jagrut Law Firm</p>
              </div>
              <div>
                <span>Office Address</span>
                <p>{address}</p>
              </div>
              {phone ? (
                <div>
                  <span>Phone</span>
                  <p><a href={`tel:${phone}`}>{phone}</a></p>
                </div>
              ) : null}
              {whatsappHref ? (
                <div>
                  <span>WhatsApp</span>
                  <p><Link href={whatsappHref} target="_blank" rel="noreferrer">Message on WhatsApp</Link></p>
                </div>
              ) : null}
              {email ? (
                <div>
                  <span>Email</span>
                  <p><a href={`mailto:${email}`}>{email}</a></p>
                </div>
              ) : null}
            </div>
            <Link href={JAGRUT_LAW_LOCATION.mapUrl} target="_blank" rel="noreferrer" className="jlf-location__map-frame" aria-label="Open Jagrut Law Firm location in Google Maps">
              <span>{JAGRUT_LAW_LOCATION.locality}</span>
              <strong>{JAGRUT_LAW_LOCATION.shortAddress}</strong>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
