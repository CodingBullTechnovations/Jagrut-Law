import { AdminPage } from "@/components/admin/admin-page";
import { PublishSortFields } from "@/components/admin/publish-sort-fields";
import { getErrorMessage, getStatusMessage } from "@/lib/admin/flash";
import { listTestimonials } from "@/lib/admin/content-service";
import {
  createTestimonialAction,
  deleteTestimonialAction,
  updateTestimonialAction,
} from "@/app/(admin)/admin/actions";

type TestimonialsPageProps = {
  searchParams: Promise<{ status?: string; error?: string }>;
};

export default async function AdminTestimonialsPage({ searchParams }: TestimonialsPageProps) {
  const params = await searchParams;
  const rows = await listTestimonials();

  return (
    <AdminPage
      title="Testimonials"
      description="Manage testimonials only when approved by Jagrut Law Firm."
      statusMessage={getStatusMessage(params.status)}
      errorMessage={getErrorMessage(params.error)}
    >
      <section className="jlf-admin-card">
        <h2 className="jlf-admin-card__title">Create Testimonial</h2>
        <TestimonialForm action={createTestimonialAction} idPrefix="create_testimonial" />
      </section>

      {rows.length === 0 ? (
        <p className="jlf-admin-empty">No testimonials yet.</p>
      ) : (
        rows.map((row) => (
          <section key={row.id} className="jlf-admin-card">
            <h2 className="jlf-admin-card__title">Testimonial</h2>
            <TestimonialForm action={updateTestimonialAction} idPrefix={`testimonial_${row.id}`} defaults={row} />
            <form action={deleteTestimonialAction}>
              <input type="hidden" name="id" value={row.id} />
              <button type="submit" className="jlf-admin-btn jlf-admin-btn--danger">Delete Testimonial</button>
            </form>
          </section>
        ))
      )}
    </AdminPage>
  );
}

type TestimonialFormProps = {
  action: (formData: FormData) => Promise<void>;
  idPrefix: string;
  defaults?: {
    id: string;
    client_name: string | null;
    designation: string | null;
    location: string | null;
    quote: string;
    sort_order: number;
    is_published: boolean;
  };
};

function TestimonialForm({ action, idPrefix, defaults }: TestimonialFormProps) {
  return (
    <form action={action} className="jlf-admin-form">
      {defaults ? <input type="hidden" name="id" value={defaults.id} /> : null}

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_client_name`}>Client Name</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_client_name`} name="client_name" defaultValue={defaults?.client_name ?? ""} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_designation`}>Designation</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_designation`} name="designation" defaultValue={defaults?.designation ?? ""} />
        </div>
      </div>

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_location`}>Location</label>
      <input className="jlf-admin-form__input" id={`${idPrefix}_location`} name="location" defaultValue={defaults?.location ?? ""} />

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_quote`}>Quote</label>
      <textarea className="jlf-admin-form__textarea" id={`${idPrefix}_quote`} name="quote" rows={4} required defaultValue={defaults?.quote ?? ""} />

      <PublishSortFields idPrefix={idPrefix} sortOrder={defaults?.sort_order ?? 0} published={defaults?.is_published ?? false} />

      <button type="submit" className="jlf-admin-btn jlf-admin-btn--primary">
        {defaults ? "Update Testimonial" : "Create Testimonial"}
      </button>
    </form>
  );
}
