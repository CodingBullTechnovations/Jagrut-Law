import Link from "next/link";
import { HomepageMediaSlider } from "@/components/public/homepage-media-slider";
import { getPublishedHomepageMediaItemsBySection, getPublishedTeamProfiles } from "@/lib/supabase/public-content";
import type { Tables } from "@/types/supabase";

type FounderProfile = Tables<"team_profiles">;
type FounderVisual = {
  id?: string;
  image_url: string;
  alt_text: string;
  caption?: string | null;
};

async function getFounderProfile(): Promise<FounderProfile | null> {
  try {
    const profiles = await getPublishedTeamProfiles();
    return profiles[0] ?? null;
  } catch {
    return null;
  }
}

async function getFounderVisuals(profile: FounderProfile | null): Promise<FounderVisual[]> {
  try {
    const media = await getPublishedHomepageMediaItemsBySection("founder_led_legal_counsel");
    if (media.length > 0) {
      return media.map((item) => ({
        id: item.id,
        image_url: item.image_url,
        alt_text: item.alt_text,
        caption: item.caption,
      }));
    }
  } catch {
    // Fall back to published founder profile image below.
  }

  if (profile?.photo_url) {
    return [{
      id: profile.id,
      image_url: profile.photo_url,
      alt_text: profile.photo_alt ?? `${profile.full_name} profile photo`,
    }];
  }

  return [];
}

export async function FounderPreviewSection() {
  const profile = await getFounderProfile();
  const visuals = await getFounderVisuals(profile);

  return (
    <section className="jlf-section jlf-founder-preview" aria-label="Advocate and founder profile preview">
      <div className="jlf-container">
        <div className="jlf-founder-preview__panel">
          <div className="jlf-founder-preview__portrait" aria-hidden={visuals.length === 0}>
            <HomepageMediaSlider
              items={visuals}
              className="jlf-founder-preview__media"
              imageClassName="jlf-founder-preview__image"
              fallbackClassName="jlf-founder-preview__image jlf-founder-preview__image--fallback"
              ariaLabel="Founder-led legal counsel visual gallery"
            />
          </div>

          <div className="jlf-founder-preview__content">
            <span className="jlf-section-header__label">Advocate Profile</span>
            <h2 className="jlf-founder-preview__title">
              {profile ? profile.full_name : "Founder-Led Legal Counsel"}
            </h2>
            <p className="jlf-founder-preview__role">
              {profile?.designation ?? "Jagrut Law Firm"}
            </p>
            <p className="jlf-founder-preview__text">
              {profile?.bio ?? "Jagrut Law Firm is a woman-led legal practice focused on ethical representation, clear communication, and careful preparation for client matters in Ahmedabad and Gujarat."}
            </p>
            <div className="jlf-founder-preview__actions">
              {profile ? (
                <Link href="/about#leadership" className="jlf-btn jlf-btn--primary">
                  View Profile
                </Link>
              ) : null}
              <Link href="/about" className="jlf-btn jlf-btn--outline">
                About Jagrut Law Firm
              </Link>
            </div>
          </div>

          <aside className="jlf-founder-preview__note" aria-label="Founder profile note">
            <span>Profile Preview</span>
            <strong>Woman-led Legal Practice</strong>
            <p>Founder-led communication, document review, and careful preparation for selected legal matters.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
