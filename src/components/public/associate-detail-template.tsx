import Image from "next/image";
import Link from "next/link";
import type { Tables } from "@/types/supabase";

type AssociateDetailTemplateProps = {
  associate: Tables<"associates">;
};

function splitParagraphs(value: string | null): string[] {
  if (!value) return [];
  return value
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

export function AssociateDetailTemplate({ associate }: AssociateDetailTemplateProps) {
  const qualifications = splitParagraphs(associate.qualifications);
  const experience = splitParagraphs(associate.experience_summary);
  const showEmail = associate.show_contact_details && associate.display_email;
  const showPhone = associate.show_contact_details && associate.display_phone;

  return (
    <section className="jlf-page-content">
      <div className="jlf-container">
        <div className="jlf-associate-profile">
          <aside className="jlf-associate-profile__sidebar" aria-label={`${associate.full_name} profile summary`}>
            <div className="jlf-associate-profile__photo-wrap">
              <Image
                src={associate.profile_photo}
                alt={associate.photo_alt_text}
                fill
                sizes="(max-width: 1023px) 100vw, 380px"
                className="jlf-associate-profile__photo"
                priority
              />
            </div>
            <div className="jlf-associate-profile__summary jlf-glass">
              <p className="jlf-associate-profile__eyebrow">Associate Profile</p>
              <h2>{associate.full_name}</h2>
              <p>{associate.designation}</p>

              {associate.practice_focus.length > 0 ? (
                <div className="jlf-associate-tags" aria-label="Practice focus">
                  {associate.practice_focus.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              ) : null}

              {showEmail || showPhone ? (
                <div className="jlf-associate-profile__contact">
                  {showEmail ? <a href={`mailto:${associate.display_email}`}>{associate.display_email}</a> : null}
                  {showPhone ? <a href={`tel:${associate.display_phone}`}>{associate.display_phone}</a> : null}
                </div>
              ) : null}
            </div>
          </aside>

          <article className="jlf-rich-text jlf-associate-profile__content">
            <h2>Profile Overview</h2>
            <p>{associate.short_description}</p>

            <h2>Detailed Bio</h2>
            {splitParagraphs(associate.detailed_bio).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            {qualifications.length > 0 ? (
              <section>
                <h2>Qualifications</h2>
                {qualifications.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ) : null}

            {experience.length > 0 ? (
              <section>
                <h2>Experience Summary</h2>
                {experience.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ) : null}

            {associate.practice_focus.length > 0 ? (
              <section>
                <h2>Practice Focus</h2>
                <ul>
                  {associate.practice_focus.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            <div className="jlf-associate-profile__actions">
              <Link href="/associates" className="jlf-btn jlf-btn--outline">
                Back to Associates
              </Link>
              <Link href="/contact" className="jlf-btn jlf-btn--primary">
                Request Consultation
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
