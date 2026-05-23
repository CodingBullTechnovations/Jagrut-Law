import { AdminPage } from "@/components/admin/admin-page";
import { PublishSortFields } from "@/components/admin/publish-sort-fields";
import { SeoFields } from "@/components/admin/seo-fields";
import { getErrorMessage, getStatusMessage } from "@/lib/admin/flash";
import { listTeamProfiles } from "@/lib/admin/content-service";
import {
  createTeamProfileAction,
  deleteTeamProfileAction,
  updateTeamProfileAction,
} from "@/app/(admin)/admin/actions";

type TeamPageProps = {
  searchParams: Promise<{ status?: string; error?: string }>;
};

export default async function AdminTeamPage({ searchParams }: TeamPageProps) {
  const params = await searchParams;
  const rows = await listTeamProfiles();

  return (
    <AdminPage
      title="Team Profiles"
      description="Manage profile details, image references, and SEO metadata for advocate/team entries."
      statusMessage={getStatusMessage(params.status)}
      errorMessage={getErrorMessage(params.error)}
    >
      <section className="jlf-admin-card">
        <h2 className="jlf-admin-card__title">Create Team Profile</h2>
        <TeamProfileForm action={createTeamProfileAction} idPrefix="create_team_profile" />
      </section>

      {rows.length === 0 ? (
        <p className="jlf-admin-empty">No team profiles yet.</p>
      ) : (
        rows.map((row) => (
          <section key={row.id} className="jlf-admin-card">
            <h2 className="jlf-admin-card__title">{row.full_name}</h2>
            <TeamProfileForm action={updateTeamProfileAction} idPrefix={`team_profile_${row.id}`} defaults={row} />
            <form action={deleteTeamProfileAction}>
              <input type="hidden" name="id" value={row.id} />
              <button type="submit" className="jlf-admin-btn jlf-admin-btn--danger">Delete Team Profile</button>
            </form>
          </section>
        ))
      )}
    </AdminPage>
  );
}

type TeamProfileFormProps = {
  action: (formData: FormData) => Promise<void>;
  idPrefix: string;
  defaults?: {
    id: string;
    full_name: string;
    slug: string;
    designation: string | null;
    bio: string | null;
    photo_url: string | null;
    photo_alt: string | null;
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

function TeamProfileForm({ action, idPrefix, defaults }: TeamProfileFormProps) {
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

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_designation`}>Designation</label>
      <input className="jlf-admin-form__input" id={`${idPrefix}_designation`} name="designation" defaultValue={defaults?.designation ?? ""} />

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_bio`}>Bio</label>
      <textarea className="jlf-admin-form__textarea" id={`${idPrefix}_bio`} name="bio" rows={5} defaultValue={defaults?.bio ?? ""} />

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_photo_url`}>Photo URL</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_photo_url`} name="photo_url" defaultValue={defaults?.photo_url ?? ""} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_photo_alt`}>Photo Alt Text</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_photo_alt`} name="photo_alt" defaultValue={defaults?.photo_alt ?? ""} />
        </div>
      </div>

      <PublishSortFields idPrefix={idPrefix} sortOrder={defaults?.sort_order ?? 0} published={defaults?.is_published ?? false} />
      <SeoFields idPrefix={idPrefix} defaults={defaults} />

      <button type="submit" className="jlf-admin-btn jlf-admin-btn--primary">
        {defaults ? "Update Team Profile" : "Create Team Profile"}
      </button>
    </form>
  );
}
