import { AdminPage } from "@/components/admin/admin-page";
import { PublishSortFields } from "@/components/admin/publish-sort-fields";
import { SeoFields } from "@/components/admin/seo-fields";
import { getStatusMessage, getErrorMessage } from "@/lib/admin/flash";
import { listPracticeAreas } from "@/lib/admin/content-service";
import {
  createPracticeAreaAction,
  updatePracticeAreaAction,
  deletePracticeAreaAction,
} from "@/app/(admin)/admin/actions";

type PracticeAreasPageProps = {
  searchParams: Promise<{ status?: string; error?: string }>;
};

export default async function AdminPracticeAreasPage({ searchParams }: PracticeAreasPageProps) {
  const params = await searchParams;
  const rows = await listPracticeAreas();

  return (
    <AdminPage
      title="Practice Areas"
      description="Create and maintain service domain listings visible on the public site."
      statusMessage={getStatusMessage(params.status)}
      errorMessage={getErrorMessage(params.error)}
    >
      <section className="jlf-admin-card">
        <h2 className="jlf-admin-card__title">Create Practice Area</h2>
        <PracticeAreaForm action={createPracticeAreaAction} idPrefix="create_practice_area" />
      </section>

      {rows.length === 0 ? (
        <p className="jlf-admin-empty">No practice areas yet.</p>
      ) : (
        rows.map((row) => (
          <section key={row.id} className="jlf-admin-card">
            <h2 className="jlf-admin-card__title">{row.name}</h2>
            <PracticeAreaForm action={updatePracticeAreaAction} idPrefix={`practice_area_${row.id}`} defaults={row} />
            <form action={deletePracticeAreaAction}>
              <input type="hidden" name="id" value={row.id} />
              <button type="submit" className="jlf-admin-btn jlf-admin-btn--danger">Delete Practice Area</button>
            </form>
          </section>
        ))
      )}
    </AdminPage>
  );
}

type PracticeAreaFormProps = {
  action: (formData: FormData) => Promise<void>;
  idPrefix: string;
  defaults?: {
    id: string;
    name: string;
    slug: string;
    summary: string | null;
    content: string | null;
    featured_image: string | null;
    featured_image_alt: string | null;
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

function PracticeAreaForm({ action, idPrefix, defaults }: PracticeAreaFormProps) {
  return (
    <form action={action} className="jlf-admin-form">
      {defaults ? <input type="hidden" name="id" value={defaults.id} /> : null}

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_name`}>Name</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_name`} name="name" required defaultValue={defaults?.name} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_slug`}>Slug</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_slug`} name="slug" required defaultValue={defaults?.slug} />
        </div>
      </div>

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_summary`}>Summary</label>
      <textarea className="jlf-admin-form__textarea" id={`${idPrefix}_summary`} name="summary" rows={3} defaultValue={defaults?.summary ?? ""} />

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_content`}>Content</label>
      <textarea className="jlf-admin-form__textarea" id={`${idPrefix}_content`} name="content" rows={5} defaultValue={defaults?.content ?? ""} />

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_featured_image`}>Featured Image URL</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_featured_image`} name="featured_image" defaultValue={defaults?.featured_image ?? ""} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_featured_image_alt`}>Featured Image Alt</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_featured_image_alt`} name="featured_image_alt" defaultValue={defaults?.featured_image_alt ?? ""} />
        </div>
      </div>

      <PublishSortFields idPrefix={idPrefix} sortOrder={defaults?.sort_order ?? 0} published={defaults?.is_published ?? false} />
      <SeoFields idPrefix={idPrefix} defaults={defaults} />

      <button type="submit" className="jlf-admin-btn jlf-admin-btn--primary">
        {defaults ? "Update Practice Area" : "Create Practice Area"}
      </button>
    </form>
  );
}
