import Link from "next/link";
import { HomepageMediaSlider } from "@/components/public/homepage-media-slider";
import { getPublishedHomepageMediaItemsBySection, getPublishedHomepageSections } from "@/lib/supabase/public-content";

type AboutVisual = {
  id?: string;
  image_url: string;
  alt_text: string;
  caption?: string | null;
};

function isSafePublicImageUrl(src: string): boolean {
  if (/["'()\\\n\r]/.test(src)) return false;
  if (src.startsWith("/")) return true;

  try {
    return new URL(src).protocol === "https:";
  } catch {
    return false;
  }
}

async function getAboutVisuals(): Promise<AboutVisual[]> {
  try {
    const media = await getPublishedHomepageMediaItemsBySection("about_rooted_in_law");
    const safeMedia = media.filter((item) => isSafePublicImageUrl(item.image_url));
    if (safeMedia.length > 0) {
      return safeMedia.map((item) => ({
        id: item.id,
        image_url: item.image_url,
        alt_text: item.alt_text,
        caption: item.caption,
      }));
    }
  } catch {
    // Fall back to legacy homepage section media below.
  }

  try {
    const sections = await getPublishedHomepageSections();
    const aboutSection = sections.find((section) => section.section_key === "about");
    if (!aboutSection?.media_url || !isSafePublicImageUrl(aboutSection.media_url)) return [];

    return [{
      id: aboutSection.id,
      image_url: aboutSection.media_url,
      alt_text: aboutSection.media_alt ?? "Institutional legal visual for Jagrut Law Firm",
    }];
  } catch {
    return [];
  }
}

/** About firm preview section. */
export async function AboutSection() {
  const visuals = await getAboutVisuals();

  return (
    <section id="about" className="jlf-section jlf-about" aria-label="About Jagrut Law Firm">
      <div className="jlf-container">
        <div className="jlf-about__dossier">
          <div className="jlf-about__copy">
            <span className="jlf-about__label">About Jagrut Law Firm</span>
            <h2 className="jlf-about__title">Rooted in Law. Driven by Purpose.</h2>
            <p className="jlf-about__lead">
              Jagrut Law Firm is a woman-led legal practice in Ahmedabad focused on ethical representation, careful preparation, and clear communication.
            </p>

            <div className="jlf-about__principles" aria-label="Firm principles">
              <article>
                <span>01</span>
                <strong>Clear Communication</strong>
                <p>Clients are guided with practical language and realistic process expectations.</p>
              </article>
              <article>
                <span>02</span>
                <strong>Careful Preparation</strong>
                <p>Facts, dates, and available documents are reviewed before legal steps are discussed.</p>
              </article>
              <article>
                <span>03</span>
                <strong>Ethical Representation</strong>
                <p>The firm avoids exaggerated claims and keeps confidentiality central to every matter.</p>
              </article>
            </div>

            <Link href="/about" className="jlf-btn jlf-btn--outline">
              Learn More About the Firm
            </Link>
          </div>

          <div className="jlf-about__visual-stack">
            <div className="jlf-about__visual jlf-about__visual--image">
              <HomepageMediaSlider
                items={visuals}
                className="jlf-about__media"
                imageClassName="jlf-about__image"
                fallbackClassName="jlf-about__image jlf-about__image--fallback"
                ariaLabel="Rooted in Law visual gallery"
              />
              <div className="jlf-about__visual-overlay" aria-hidden="true" />
              <div className="jlf-about__visual-caption" aria-hidden="true">
                <span>JLF / Public Profile</span>
                <span>Legal Practice</span>
              </div>
            </div>
            <div className="jlf-about__ledger" aria-label="Firm positioning">
              <span>Woman-led legal practice</span>
              <span>Ahmedabad-based legal support</span>
              <span>Civil, criminal, family, property and consumer matters</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
