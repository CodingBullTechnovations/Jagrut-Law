import { AdminPage } from "@/components/admin/admin-page";
import { PublishSortFields } from "@/components/admin/publish-sort-fields";
import { SeoFields } from "@/components/admin/seo-fields";
import { getErrorMessage, getStatusMessage } from "@/lib/admin/flash";
import { listFaqs } from "@/lib/admin/content-service";
import { createFaqAction, deleteFaqAction, updateFaqAction } from "@/app/(admin)/admin/actions";

type FaqsPageProps = {
  searchParams: Promise<{ status?: string; error?: string }>;
};

export default async function AdminFaqsPage({ searchParams }: FaqsPageProps) {
  const params = await searchParams;
  const rows = await listFaqs();

  return (
    <AdminPage
      title="FAQs"
      description="Manage question/answer entries and SEO metadata."
      statusMessage={getStatusMessage(params.status)}
      errorMessage={getErrorMessage(params.error)}
    >
      <section className="jlf-admin-card">
        <h2 className="jlf-admin-card__title">Create FAQ</h2>
        <FaqForm action={createFaqAction} idPrefix="create_faq" />
      </section>

      {rows.length === 0 ? (
        <p className="jlf-admin-empty">No FAQs yet.</p>
      ) : (
        rows.map((row) => (
          <section key={row.id} className="jlf-admin-card">
            <h2 className="jlf-admin-card__title">{row.question}</h2>
            <FaqForm action={updateFaqAction} idPrefix={`faq_${row.id}`} defaults={row} />
            <form action={deleteFaqAction}>
              <input type="hidden" name="id" value={row.id} />
              <button type="submit" className="jlf-admin-btn jlf-admin-btn--danger">Delete FAQ</button>
            </form>
          </section>
        ))
      )}
    </AdminPage>
  );
}

type FaqFormProps = {
  action: (formData: FormData) => Promise<void>;
  idPrefix: string;
  defaults?: {
    id: string;
    question: string;
    answer: string;
    sort_order: number;
    is_published: boolean;
    seo_title: string | null;
    seo_description: string | null;
    og_title: string | null;
    og_description: string | null;
    og_image: string | null;
    og_image_alt: string | null;
  };
};

function FaqForm({ action, idPrefix, defaults }: FaqFormProps) {
  return (
    <form action={action} className="jlf-admin-form">
      {defaults ? <input type="hidden" name="id" value={defaults.id} /> : null}
      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_question`}>Question</label>
      <input className="jlf-admin-form__input" id={`${idPrefix}_question`} name="question" required defaultValue={defaults?.question} />

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_answer`}>Answer</label>
      <textarea className="jlf-admin-form__textarea" id={`${idPrefix}_answer`} name="answer" rows={6} required defaultValue={defaults?.answer ?? ""} />

      <PublishSortFields idPrefix={idPrefix} sortOrder={defaults?.sort_order ?? 0} published={defaults?.is_published ?? false} />
      <SeoFields idPrefix={idPrefix} defaults={defaults} />

      <button type="submit" className="jlf-admin-btn jlf-admin-btn--primary">
        {defaults ? "Update FAQ" : "Create FAQ"}
      </button>
    </form>
  );
}
