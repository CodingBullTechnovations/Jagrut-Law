import { AdminPage } from "@/components/admin/admin-page";
import { PublishSortFields } from "@/components/admin/publish-sort-fields";
import { SeoFields } from "@/components/admin/seo-fields";
import { getErrorMessage, getStatusMessage } from "@/lib/admin/flash";
import { listAssociates, listMediaAssets } from "@/lib/admin/content-service";
import {
  createAssociateAction,
  deleteAssociateAction,
  updateAssociateAction,
} from "@/app/(admin)/admin/actions";

type AssociatesPageProps = {
  searchParams: Promise<{ status?: string; error?: string }>;
};

type AssociateDefaults = {
  id: string;
  full_name: string;
  slug: string;
  designation: string;
  short_description: string;
  detailed_bio: string;
  qualifications: string | null;
  experience_summary: string | null;
  practice_focus: string[];
  profile_photo: string;
  photo_alt_text: string;
  display_email: string | null;
  display_phone: string | null;
  show_contact_details: boolean;
  sort_order: number;
  is_published: boolean;
  seo_title: string | null;
  seo_description: string | null;
  og_title: string | null;
  og_description: string | null;
  og_image: string | null;
  og_image_alt: string | null;
};

type MediaOption = {
  id: string;
  title: string;
  public_url: string | null;
  file_path: string;
};

type AssociateFormProps = {
  action: (formData: FormData) => Promise<void>;
  idPrefix: string;
  mediaOptions: MediaOption[];
  defaults?: AssociateDefaults;
};

export default async function AdminAssociatesPage({ searchParams }: AssociatesPageProps) {
  const params = await searchParams;
  const [rows, mediaOptions] = await Promise.all([listAssociates(), listMediaAssets()]);

  return (
    <AdminPage
      title="Associates"
      description="Manage public associate profiles, photo references, contact visibility, ordering, publish state, and SEO metadata."
      statusMessage={getStatusMessage(params.status)}
      errorMessage={getErrorMessage(params.error)}
    >
      <section className="jlf-admin-card">
        <h2 className="jlf-admin-card__title">Create Associate</h2>
        <AssociateForm action={createAssociateAction} idPrefix="create_associate" mediaOptions={mediaOptions} />
      </section>

      {rows.length === 0 ? (
        <p className="jlf-admin-empty">No associates yet.</p>
      ) : (
        rows.map((row) => (
          <section key={row.id} className="jlf-admin-card">
            <h2 className="jlf-admin-card__title">{row.full_name}</h2>
            <AssociateForm
              action={updateAssociateAction}
              idPrefix={`associate_${row.id}`}
              defaults={row}
              mediaOptions={mediaOptions}
            />
            <form action={deleteAssociateAction}>
              <input type="hidden" name="id" value={row.id} />
              <button type="submit" className="jlf-admin-btn jlf-admin-btn--danger">Delete Associate</button>
            </form>
          </section>
        ))
      )}
    </AdminPage>
  );
}

function AssociateForm({ action, idPrefix, defaults, mediaOptions }: AssociateFormProps) {
  const mediaListId = `${idPrefix}_media_options`;

  return (
    <form action={action} className="jlf-admin-form">
      {defaults ? <input type="hidden" name="id" value={defaults.id} /> : null}

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_full_name`}>Full Name</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_full_name`} name="full_name" required defaultValue={defaults?.full_name} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_slug`}>Slug</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_slug`} name="slug" required defaultValue={defaults?.slug} />
        </div>
      </div>

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_designation`}>Designation / Role</label>
      <input className="jlf-admin-form__input" id={`${idPrefix}_designation`} name="designation" required defaultValue={defaults?.designation ?? ""} />

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_short_description`}>Short Description</label>
      <textarea className="jlf-admin-form__textarea" id={`${idPrefix}_short_description`} name="short_description" rows={3} required defaultValue={defaults?.short_description ?? ""} />

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_detailed_bio`}>Detailed Bio</label>
      <textarea className="jlf-admin-form__textarea" id={`${idPrefix}_detailed_bio`} name="detailed_bio" rows={7} required defaultValue={defaults?.detailed_bio ?? ""} />

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_qualifications`}>Qualifications</label>
          <textarea className="jlf-admin-form__textarea" id={`${idPrefix}_qualifications`} name="qualifications" rows={4} defaultValue={defaults?.qualifications ?? ""} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_experience_summary`}>Experience Summary</label>
          <textarea className="jlf-admin-form__textarea" id={`${idPrefix}_experience_summary`} name="experience_summary" rows={4} defaultValue={defaults?.experience_summary ?? ""} />
        </div>
      </div>

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_practice_focus`}>Practice Focus / Expertise Tags</label>
      <input
        className="jlf-admin-form__input"
        id={`${idPrefix}_practice_focus`}
        name="practice_focus"
        defaultValue={defaults?.practice_focus.join(", ") ?? ""}
        placeholder="Property Law, Family Law, Civil Litigation"
      />
      <p className="jlf-admin-form__hint">Separate tags with commas. Up to 12 tags are allowed.</p>

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_profile_photo`}>Profile Photo URL</label>
          <input
            className="jlf-admin-form__input"
            id={`${idPrefix}_profile_photo`}
            name="profile_photo"
            list={mediaListId}
            required
            defaultValue={defaults?.profile_photo ?? ""}
          />
          <datalist id={mediaListId}>
            {mediaOptions.map((asset) => {
              const value = asset.public_url ?? asset.file_path;
              return <option key={asset.id} value={value} label={asset.title} />;
            })}
          </datalist>
          <p className="jlf-admin-form__hint">Use an existing Media Asset URL or a Supabase Storage public URL.</p>
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_photo_alt_text`}>Photo Alt Text</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_photo_alt_text`} name="photo_alt_text" required defaultValue={defaults?.photo_alt_text ?? ""} />
        </div>
      </div>

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_display_email`}>Display Email</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_display_email`} name="display_email" type="email" defaultValue={defaults?.display_email ?? ""} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_display_phone`}>Display Phone</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_display_phone`} name="display_phone" defaultValue={defaults?.display_phone ?? ""} />
        </div>
      </div>

      <label className="jlf-admin-form__checkbox">
        <input type="checkbox" name="show_contact_details" defaultChecked={defaults?.show_contact_details ?? false} />
        Show email/phone on the public profile
      </label>

      <PublishSortFields idPrefix={idPrefix} sortOrder={defaults?.sort_order ?? 0} published={defaults?.is_published ?? false} />
      <SeoFields idPrefix={idPrefix} defaults={defaults} />

      <button type="submit" className="jlf-admin-btn jlf-admin-btn--primary">
        {defaults ? "Update Associate" : "Create Associate"}
      </button>
    </form>
  );
}
