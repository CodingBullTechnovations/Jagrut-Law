import Link from "next/link";
import { PracticeSpotlight, type PracticeSpotlightItem } from "@/components/public/practice-spotlight";
import { PRACTICE_AREAS } from "@/lib/public-content/placeholders";
import { isSupabasePublicConfigured } from "@/lib/supabase/config";
import { getPublishedHomepageMediaItemsBySection, getPublishedPracticeAreas } from "@/lib/supabase/public-content";
import type { Tables } from "@/types/supabase";

type HomepagePracticeArea = {
  title: string;
  summary: string;
  href: string;
  scope: string;
  cue: string;
  imageUrl: string;
  imageAlt: string;
};

const DEFAULT_IMAGE = "/hero/hero-poster.jpg";

function cueForTitle(title: string): string {
  const normalized = title.toLowerCase();
  if (normalized.includes("family")) return "Domestic counsel";
  if (normalized.includes("civil")) return "Dispute review";
  if (normalized.includes("criminal")) return "Procedural support";
  if (normalized.includes("bail")) return "Time-sensitive";
  if (normalized.includes("property")) return "Title & possession";
  if (normalized.includes("cheque")) return "Commercial notices";
  if (normalized.includes("consumer")) return "Forum guidance";
  if (normalized.includes("marriage")) return "Document process";
  return "Legal support";
}

async function getHomepagePracticeAreas(): Promise<HomepagePracticeArea[]> {
  let fallbackImage = DEFAULT_IMAGE;
  let fallbackAlt = "Courtroom interior representing Jagrut Law Firm legal support";
  const supabaseConfigured = isSupabasePublicConfigured();

  if (supabaseConfigured) {
    try {
      const media = await getPublishedHomepageMediaItemsBySection("legal_support_by_matter_type");
      if (media[0]) {
        fallbackImage = media[0].image_url;
        fallbackAlt = media[0].alt_text;
      }
    } catch {
      // Keep static visual fallback when section media is unavailable.
    }
  }

  if (supabaseConfigured) {
    try {
      const published = await getPublishedPracticeAreas();
      return published.map((area) => mapPracticeAreaRow(area, fallbackImage, fallbackAlt));
    } catch {
      return [];
    }
  }

  return PRACTICE_AREAS.map((area) => ({
    title: area.title,
    summary: area.summary,
    href: `/practice-areas/${area.slug}`,
    scope: area.scope,
    cue: cueForTitle(area.title),
    imageUrl: fallbackImage,
    imageAlt: fallbackAlt,
  }));
}

function mapPracticeAreaRow(area: Tables<"practice_areas">, fallbackImage: string, fallbackAlt: string): HomepagePracticeArea {
  return {
    title: area.name,
    summary: area.summary ?? "Review this practice area for general legal support information from Jagrut Law Firm.",
    href: `/practice-areas/${area.slug}`,
    scope: area.summary ? "Practice area" : "Legal support",
    cue: cueForTitle(area.name),
    imageUrl: area.featured_image ?? fallbackImage,
    imageAlt: area.featured_image_alt ?? fallbackAlt,
  };
}

/** Practice areas preview section. */
export async function PracticeAreasSection() {
  const practiceAreas = await getHomepagePracticeAreas();
  const [featuredArea, ...docketAreas] = practiceAreas;
  const spotlightItems: PracticeSpotlightItem[] = practiceAreas.map((area) => ({ ...area }));

  return (
    <section id="practice-areas" className="jlf-section jlf-practice" aria-label="Practice areas">
      <div className="jlf-practice__ambient" aria-hidden="true" />
      <div className="jlf-container jlf-container--wide">
        <div className="jlf-practice__masthead">
          <div className="jlf-practice__intro">
            <span className="jlf-section-header__label">Practice Areas</span>
            <h2 className="jlf-practice__title">Legal Support by Matter Type</h2>
            <p>
              Select the area closest to your concern. Each matter still requires document review, facts, and legal assessment before any next step is suggested.
            </p>
          </div>
          <aside className="jlf-practice__brief" aria-label="Consultation preparation note">
            <span>Consultation Brief</span>
            <p>Bring notices, agreements, orders, messages, identity details, and important dates where available.</p>
          </aside>
        </div>

        <div className="jlf-practice__showcase">
          <PracticeSpotlight items={spotlightItems} />

          <div className="jlf-practice__docket" aria-label="Practice area links">
            {docketAreas.map((area, index) => {
              const divisionNumber = String(index + 2).padStart(2, "0");
              return (
                <article key={area.title} className="jlf-practice__docket-row">
                  <div className="jlf-practice__docket-index">
                    <span>{divisionNumber}</span>
                  </div>
                  <div className="jlf-practice__docket-copy">
                    <span className="jlf-practice__eyebrow">{area.cue}</span>
                    <h3>{area.title}</h3>
                    <p>{area.summary}</p>
                  </div>
                  <div className="jlf-practice__docket-side">
                    <span>{area.scope}</span>
                    <Link href={area.href} className="jlf-practice__docket-link">
                      View
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="jlf-practice__rail" aria-label="Common practice areas">
          {(featuredArea ? practiceAreas : []).map((area) => (
            <Link key={area.title} href={area.href}>
              {area.title}
            </Link>
          ))}
        </div>

        <div className="jlf-practice__cta">
          <Link href="/practice-areas" className="jlf-btn jlf-btn--outline">
            View All Practice Areas
          </Link>
        </div>
      </div>
    </section>
  );
}
