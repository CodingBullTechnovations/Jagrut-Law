import { AdminPage } from "@/components/admin/admin-page";
import { PublishSortFields } from "@/components/admin/publish-sort-fields";
import { SeoFields } from "@/components/admin/seo-fields";
import { getStatusMessage, getErrorMessage } from "@/lib/admin/flash";
import { listPracticeAreas, listServicePages } from "@/lib/admin/content-service";
import {
  createServicePageAction,
  deleteServicePageAction,
  updateServicePageAction,
} from "@/app/(admin)/admin/actions";

type ServicePagesPageProps = {
  searchParams: Promise<{ status?: string; error?: string }>;
};

export default async function AdminServicePagesPage({ searchParams }: ServicePagesPageProps) {
  const params = await searchParams;
  const [rows, practiceAreas] = await Promise.all([listServicePages(), listPracticeAreas()]);
  const practiceAreaMap = new Map(practiceAreas.map((area) => [area.id, area.name]));

  return (
    <AdminPage
      title="Service Pages"
      description="Manage detailed service content, SEO fields, and publish/sort controls."
      statusMessage={getStatusMessage(params.status)}
      errorMessage={getErrorMessage(params.error)}
    >
      <section className="jlf-admin-card">
        <h2 className="jlf-admin-card__title">Create Service Page</h2>
        <ServicePageForm
          action={createServicePageAction}
          idPrefix="create_service_page"
          practiceAreas={practiceAreas}
        />
      </section>

      {rows.length === 0 ? (
        <p className="jlf-admin-empty">No service pages yet.</p>
      ) : (
        rows.map((row) => (
          <section key={row.id} className="jlf-admin-card">
            <h2 className="jlf-admin-card__title">{row.title}</h2>
            <p className="jlf-admin-card__meta">
              Linked Practice Area: {row.practice_area_id ? practiceAreaMap.get(row.practice_area_id) ?? "Unknown" : "None"}
            </p>
            <ServicePageForm
              action={updateServicePageAction}
              idPrefix={`service_page_${row.id}`}
              defaults={row}
              practiceAreas={practiceAreas}
            />
            <form action={deleteServicePageAction}>
              <input type="hidden" name="id" value={row.id} />
              <button type="submit" className="jlf-admin-btn jlf-admin-btn--danger">Delete Service Page</button>
            </form>
          </section>
        ))
      )}
    </AdminPage>
  );
}

type PracticeAreaOption = {
  id: string;
  name: string;
};

type ServicePageFormProps = {
  action: (formData: FormData) => Promise<void>;
  idPrefix: string;
  practiceAreas: PracticeAreaOption[];
  defaults?: {
    id: string;
    practice_area_id: string | null;
    title: string;
    slug: string;
    excerpt: string | null;
    content: string | null;
    hero_image: string | null;
    hero_image_alt: string | null;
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

function ServicePageForm({ action, idPrefix, practiceAreas, defaults }: ServicePageFormProps) {
  return (
    <form action={action} className="jlf-admin-form">
      {defaults ? <input type="hidden" name="id" value={defaults.id} /> : null}

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_title`}>Title</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_title`} name="title" required defaultValue={defaults?.title} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_slug`}>Slug</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_slug`} name="slug" required defaultValue={defaults?.slug} />
        </div>
      </div>

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_practice_area_id`}>Practice Area</label>
      <select className="jlf-admin-form__input" id={`${idPrefix}_practice_area_id`} name="practice_area_id" defaultValue={defaults?.practice_area_id ?? ""}>
        <option value="">Unlinked</option>
        {practiceAreas.map((area) => (
          <option key={area.id} value={area.id}>{area.name}</option>
        ))}
      </select>

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_excerpt`}>Excerpt</label>
      <textarea className="jlf-admin-form__textarea" id={`${idPrefix}_excerpt`} name="excerpt" rows={3} defaultValue={defaults?.excerpt ?? ""} />

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_content`}>Content</label>
      <textarea className="jlf-admin-form__textarea" id={`${idPrefix}_content`} name="content" rows={6} defaultValue={defaults?.content ?? ""} />

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_hero_image`}>Hero Image URL</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_hero_image`} name="hero_image" defaultValue={defaults?.hero_image ?? ""} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_hero_image_alt`}>Hero Image Alt</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_hero_image_alt`} name="hero_image_alt" defaultValue={defaults?.hero_image_alt ?? ""} />
        </div>
      </div>

      <PublishSortFields idPrefix={idPrefix} sortOrder={defaults?.sort_order ?? 0} published={defaults?.is_published ?? false} />
      <SeoFields idPrefix={idPrefix} defaults={defaults} />

      <button type="submit" className="jlf-admin-btn jlf-admin-btn--primary">
        {defaults ? "Update Service Page" : "Create Service Page"}
      </button>
    </form>
  );
}
