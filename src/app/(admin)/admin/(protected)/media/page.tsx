import { AdminPage } from "@/components/admin/admin-page";
import { PublishSortFields } from "@/components/admin/publish-sort-fields";
import { getErrorMessage, getStatusMessage } from "@/lib/admin/flash";
import { listMediaAssets } from "@/lib/admin/content-service";
import {
  createMediaAssetAction,
  deleteMediaAssetAction,
  updateMediaAssetAction,
} from "@/app/(admin)/admin/actions";

type MediaPageProps = {
  searchParams: Promise<{ status?: string; error?: string }>;
};

export default async function AdminMediaPage({ searchParams }: MediaPageProps) {
  const params = await searchParams;
  const rows = await listMediaAssets();

  return (
    <AdminPage
      title="Media Assets"
      description="Manage media metadata references only. This UI does not upload client files."
      statusMessage={getStatusMessage(params.status)}
      errorMessage={getErrorMessage(params.error)}
    >
      <section className="jlf-admin-card">
        <h2 className="jlf-admin-card__title">Create Media Asset</h2>
        <MediaAssetForm action={createMediaAssetAction} idPrefix="create_media_asset" />
      </section>

      {rows.length === 0 ? (
        <p className="jlf-admin-empty">No media assets yet.</p>
      ) : (
        rows.map((row) => (
          <section key={row.id} className="jlf-admin-card">
            <h2 className="jlf-admin-card__title">{row.title}</h2>
            <MediaAssetForm action={updateMediaAssetAction} idPrefix={`media_asset_${row.id}`} defaults={row} />
            <form action={deleteMediaAssetAction}>
              <input type="hidden" name="id" value={row.id} />
              <button type="submit" className="jlf-admin-btn jlf-admin-btn--danger">Delete Media Asset</button>
            </form>
          </section>
        ))
      )}
    </AdminPage>
  );
}

type MediaAssetFormProps = {
  action: (formData: FormData) => Promise<void>;
  idPrefix: string;
  defaults?: {
    id: string;
    title: string;
    file_path: string;
    public_url: string | null;
    mime_type: string;
    file_size_bytes: number;
    width: number | null;
    height: number | null;
    alt_text: string | null;
    sort_order: number;
    is_published: boolean;
  };
};

function MediaAssetForm({ action, idPrefix, defaults }: MediaAssetFormProps) {
  return (
    <form action={action} className="jlf-admin-form">
      {defaults ? <input type="hidden" name="id" value={defaults.id} /> : null}

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_title`}>Title</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_title`} name="title" required defaultValue={defaults?.title} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_mime_type`}>MIME Type</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_mime_type`} name="mime_type" required defaultValue={defaults?.mime_type} />
        </div>
      </div>

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_file_path`}>Storage Path</label>
      <input className="jlf-admin-form__input" id={`${idPrefix}_file_path`} name="file_path" required defaultValue={defaults?.file_path} />

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_public_url`}>Public URL</label>
      <input className="jlf-admin-form__input" id={`${idPrefix}_public_url`} name="public_url" defaultValue={defaults?.public_url ?? ""} />

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_file_size_bytes`}>File Size (bytes)</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_file_size_bytes`} name="file_size_bytes" type="number" min={0} required defaultValue={defaults?.file_size_bytes ?? 0} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_alt_text`}>Alt Text</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_alt_text`} name="alt_text" defaultValue={defaults?.alt_text ?? ""} />
        </div>
      </div>

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_width`}>Width</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_width`} name="width" type="number" min={1} defaultValue={defaults?.width ?? ""} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_height`}>Height</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_height`} name="height" type="number" min={1} defaultValue={defaults?.height ?? ""} />
        </div>
      </div>

      <PublishSortFields idPrefix={idPrefix} sortOrder={defaults?.sort_order ?? 0} published={defaults?.is_published ?? true} />

      <button type="submit" className="jlf-admin-btn jlf-admin-btn--primary">
        {defaults ? "Update Media Asset" : "Create Media Asset"}
      </button>
    </form>
  );
}
