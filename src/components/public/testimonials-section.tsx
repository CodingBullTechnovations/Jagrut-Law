import { getPublishedTestimonials } from "@/lib/supabase/public-content";
import type { Tables } from "@/types/supabase";

async function getTestimonials(): Promise<Tables<"testimonials">[]> {
  try {
    const testimonials = await getPublishedTestimonials();
    return testimonials.slice(0, 3);
  } catch {
    return [];
  }
}

export async function TestimonialsSection() {
  const testimonials = await getTestimonials();

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section className="jlf-section jlf-testimonials" aria-label="Client feedback">
      <div className="jlf-container">
        <div className="jlf-section-header">
          <span className="jlf-section-header__label">Client Feedback</span>
          <h2 className="jlf-section-header__title">Published Client Feedback</h2>
          <hr className="jlf-divider" />
          <p className="jlf-section-header__subtitle">
            Approved feedback only. No outcomes, rankings, or success guarantees are represented here.
          </p>
        </div>

        <div className="jlf-testimonials__grid">
          {testimonials.map((testimonial) => (
            <article key={testimonial.id} className="jlf-testimonials__card jlf-glass">
              <blockquote>{testimonial.quote}</blockquote>
              <p>
                {testimonial.client_name ?? "Client"}
                {testimonial.location ? <span> · {testimonial.location}</span> : null}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
