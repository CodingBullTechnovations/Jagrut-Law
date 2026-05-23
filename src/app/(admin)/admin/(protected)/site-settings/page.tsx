import { AdminPage } from "@/components/admin/admin-page";
import { getErrorMessage, getStatusMessage } from "@/lib/admin/flash";
import { listSiteSettings } from "@/lib/admin/content-service";
import {
  createSiteSettingsAction,
  deleteSiteSettingsAction,
  updateSiteSettingsAction,
} from "@/app/(admin)/admin/actions";

type SiteSettingsPageProps = {
  searchParams: Promise<{
    status?: string;
    error?: string;
  }>;
};

export default async function AdminSiteSettingsPage({ searchParams }: SiteSettingsPageProps) {
  const params = await searchParams;
  const rows = await listSiteSettings();

  return (
    <AdminPage
      title="Site Settings"
      description="Manage global contact/footer defaults and baseline SEO fields."
      statusMessage={getStatusMessage(params.status)}
      errorMessage={getErrorMessage(params.error)}
    >
      <section className="jlf-admin-card">
        <h2 className="jlf-admin-card__title">Create Site Settings Entry</h2>
        <SiteSettingsForm action={createSiteSettingsAction} />
      </section>

      {rows.length === 0 ? (
        <p className="jlf-admin-empty">No settings records yet.</p>
      ) : (
        rows.map((row) => (
          <section key={row.id} className="jlf-admin-card">
            <h2 className="jlf-admin-card__title">Record: {row.site_name}</h2>
            <SiteSettingsForm
              action={updateSiteSettingsAction}
              defaults={{
                id: row.id,
                site_name: row.site_name,
                primary_phone: row.primary_phone ?? "",
                primary_email: row.primary_email ?? "",
                office_address: row.office_address ?? "",
                footer_text: row.footer_text ?? "",
                default_seo_title: row.default_seo_title ?? "",
                default_seo_description: row.default_seo_description ?? "",
                default_og_image: row.default_og_image ?? "",
                default_og_image_alt: row.default_og_image_alt ?? "",
                canonical_base_url: row.canonical_base_url ?? "",
                social_links: JSON.stringify(row.social_links ?? {}, null, 2),
                is_published: row.is_published,
              }}
            />
            <form action={deleteSiteSettingsAction}>
              <input type="hidden" name="id" value={row.id} />
              <button type="submit" className="jlf-admin-btn jlf-admin-btn--danger">Delete Record</button>
            </form>
          </section>
        ))
      )}
    </AdminPage>
  );
}

type SiteSettingsFormProps = {
  action: (formData: FormData) => Promise<void>;
  defaults?: {
    id: string;
    site_name: string;
    primary_phone: string;
    primary_email: string;
    office_address: string;
    footer_text: string;
    default_seo_title: string;
    default_seo_description: string;
    default_og_image: string;
    default_og_image_alt: string;
    canonical_base_url: string;
    social_links: string;
    is_published: boolean;
  };
};

function SiteSettingsForm({ action, defaults }: SiteSettingsFormProps) {
  return (
    <form action={action} className="jlf-admin-form">
      {defaults ? <input type="hidden" name="id" value={defaults.id} /> : null}
      <label className="jlf-admin-form__label" htmlFor={defaults ? `site_name_${defaults.id}` : "site_name_create"}>
        Site Name
      </label>
      <input
        className="jlf-admin-form__input"
        id={defaults ? `site_name_${defaults.id}` : "site_name_create"}
        name="site_name"
        required
        defaultValue={defaults?.site_name}
      />

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={defaults ? `primary_phone_${defaults.id}` : "primary_phone_create"}>Primary Phone</label>
          <input className="jlf-admin-form__input" id={defaults ? `primary_phone_${defaults.id}` : "primary_phone_create"} name="primary_phone" defaultValue={defaults?.primary_phone} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={defaults ? `primary_email_${defaults.id}` : "primary_email_create"}>Primary Email</label>
          <input className="jlf-admin-form__input" id={defaults ? `primary_email_${defaults.id}` : "primary_email_create"} name="primary_email" type="email" defaultValue={defaults?.primary_email} />
        </div>
      </div>

      <label className="jlf-admin-form__label" htmlFor={defaults ? `office_address_${defaults.id}` : "office_address_create"}>Office Address</label>
      <textarea className="jlf-admin-form__textarea" id={defaults ? `office_address_${defaults.id}` : "office_address_create"} name="office_address" rows={3} defaultValue={defaults?.office_address} />

      <label className="jlf-admin-form__label" htmlFor={defaults ? `footer_text_${defaults.id}` : "footer_text_create"}>Footer Text</label>
      <textarea className="jlf-admin-form__textarea" id={defaults ? `footer_text_${defaults.id}` : "footer_text_create"} name="footer_text" rows={3} defaultValue={defaults?.footer_text} />

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={defaults ? `default_seo_title_${defaults.id}` : "default_seo_title_create"}>Default SEO Title</label>
          <input className="jlf-admin-form__input" id={defaults ? `default_seo_title_${defaults.id}` : "default_seo_title_create"} name="default_seo_title" defaultValue={defaults?.default_seo_title} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={defaults ? `default_og_image_${defaults.id}` : "default_og_image_create"}>Default OG Image URL</label>
          <input className="jlf-admin-form__input" id={defaults ? `default_og_image_${defaults.id}` : "default_og_image_create"} name="default_og_image" defaultValue={defaults?.default_og_image} />
        </div>
      </div>

      <label className="jlf-admin-form__label" htmlFor={defaults ? `default_seo_description_${defaults.id}` : "default_seo_description_create"}>Default SEO Description</label>
      <textarea className="jlf-admin-form__textarea" id={defaults ? `default_seo_description_${defaults.id}` : "default_seo_description_create"} name="default_seo_description" rows={3} defaultValue={defaults?.default_seo_description} />

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={defaults ? `default_og_image_alt_${defaults.id}` : "default_og_image_alt_create"}>Default OG Alt Text</label>
          <input className="jlf-admin-form__input" id={defaults ? `default_og_image_alt_${defaults.id}` : "default_og_image_alt_create"} name="default_og_image_alt" defaultValue={defaults?.default_og_image_alt} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={defaults ? `canonical_base_url_${defaults.id}` : "canonical_base_url_create"}>Canonical Base URL</label>
          <input className="jlf-admin-form__input" id={defaults ? `canonical_base_url_${defaults.id}` : "canonical_base_url_create"} name="canonical_base_url" defaultValue={defaults?.canonical_base_url} />
        </div>
      </div>

      <label className="jlf-admin-form__label" htmlFor={defaults ? `social_links_${defaults.id}` : "social_links_create"}>Social Links JSON</label>
      <textarea className="jlf-admin-form__textarea" id={defaults ? `social_links_${defaults.id}` : "social_links_create"} name="social_links" rows={4} defaultValue={defaults?.social_links ?? "{}"} />

      <label className="jlf-admin-form__checkbox">
        <input type="checkbox" name="is_published" defaultChecked={defaults?.is_published ?? true} />
        Published
      </label>

      <button type="submit" className="jlf-admin-btn jlf-admin-btn--primary">
        {defaults ? "Update Settings" : "Create Settings"}
      </button>
    </form>
  );
}
