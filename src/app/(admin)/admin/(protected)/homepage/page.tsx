import { AdminPage } from "@/components/admin/admin-page";
import { PublishSortFields } from "@/components/admin/publish-sort-fields";
import { SeoFields } from "@/components/admin/seo-fields";
import { getStatusMessage, getErrorMessage } from "@/lib/admin/flash";
import { listHomepageMediaItems, listHomepageSections } from "@/lib/admin/content-service";
import {
  createHomepageMediaItemAction,
  createHomepageSectionAction,
  deleteHomepageMediaItemAction,
  deleteHomepageSectionAction,
  updateHomepageMediaItemAction,
  updateHomepageSectionAction,
} from "@/app/(admin)/admin/actions";

type HomepagePageProps = {
  searchParams: Promise<{ status?: string; error?: string }>;
};

export default async function AdminHomepagePage({ searchParams }: HomepagePageProps) {
  const params = await searchParams;
  const sections = await listHomepageSections();
  const mediaItems = await listHomepageMediaItems();

  return (
    <AdminPage
      title="Homepage Sections"
      description="Manage hero/support section copy, links, media references, SEO fields, publish state, and sort order."
      statusMessage={getStatusMessage(params.status)}
      errorMessage={getErrorMessage(params.error)}
    >
      <section className="jlf-admin-card">
        <h2 className="jlf-admin-card__title">Create Section</h2>
        <HomepageSectionForm action={createHomepageSectionAction} idPrefix="create_homepage_section" />
      </section>

      <section className="jlf-admin-card">
        <h2 className="jlf-admin-card__title">Create Homepage Media Item</h2>
        <p className="jlf-admin-card__meta">
          Supported section keys: legal_support_by_matter_type, about_rooted_in_law, founder_led_legal_counsel.
        </p>
        <HomepageMediaItemForm action={createHomepageMediaItemAction} idPrefix="create_homepage_media_item" />
      </section>

      {mediaItems.length === 0 ? (
        <p className="jlf-admin-empty">No homepage media items yet.</p>
      ) : (
        mediaItems.map((item) => (
          <section key={item.id} className="jlf-admin-card">
            <h2 className="jlf-admin-card__title">Media: {item.section_key}</h2>
            <HomepageMediaItemForm
              action={updateHomepageMediaItemAction}
              idPrefix={`homepage_media_item_${item.id}`}
              defaults={item}
            />
            <form action={deleteHomepageMediaItemAction}>
              <input type="hidden" name="id" value={item.id} />
              <button type="submit" className="jlf-admin-btn jlf-admin-btn--danger">Delete Media Item</button>
            </form>
          </section>
        ))
      )}

      {sections.length === 0 ? (
        <p className="jlf-admin-empty">No homepage sections yet.</p>
      ) : (
        sections.map((section) => (
          <section key={section.id} className="jlf-admin-card">
            <h2 className="jlf-admin-card__title">Section: {section.section_key}</h2>
            <HomepageSectionForm
              action={updateHomepageSectionAction}
              idPrefix={`homepage_section_${section.id}`}
              defaults={section}
            />
            <form action={deleteHomepageSectionAction}>
              <input type="hidden" name="id" value={section.id} />
              <button type="submit" className="jlf-admin-btn jlf-admin-btn--danger">Delete Section</button>
            </form>
          </section>
        ))
      )}
    </AdminPage>
  );
}

type HomepageMediaItemFormProps = {
  action: (formData: FormData) => Promise<void>;
  idPrefix: string;
  defaults?: {
    id: string;
    section_key: string;
    image_url: string;
    alt_text: string;
    caption: string | null;
    sort_order: number;
    is_published: boolean;
  };
};

function HomepageMediaItemForm({ action, idPrefix, defaults }: HomepageMediaItemFormProps) {
  return (
    <form action={action} className="jlf-admin-form">
      {defaults ? <input type="hidden" name="id" value={defaults.id} /> : null}

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_section_key`}>Section Key</label>
          <select className="jlf-admin-form__input" id={`${idPrefix}_section_key`} name="section_key" required defaultValue={defaults?.section_key ?? "legal_support_by_matter_type"}>
            <option value="legal_support_by_matter_type">Legal Support by Matter Type</option>
            <option value="about_rooted_in_law">Rooted in Law. Driven by Purpose.</option>
            <option value="founder_led_legal_counsel">Founder-Led Legal Counsel</option>
          </select>
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_sort_order`}>Display Order</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_sort_order`} name="sort_order" type="number" min={0} defaultValue={defaults?.sort_order ?? 0} />
        </div>
      </div>

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_image_url`}>Image URL</label>
      <input className="jlf-admin-form__input" id={`${idPrefix}_image_url`} name="image_url" required defaultValue={defaults?.image_url ?? ""} />

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_alt_text`}>Image Alt Text</label>
      <input className="jlf-admin-form__input" id={`${idPrefix}_alt_text`} name="alt_text" required defaultValue={defaults?.alt_text ?? ""} />

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_caption`}>Caption</label>
      <input className="jlf-admin-form__input" id={`${idPrefix}_caption`} name="caption" defaultValue={defaults?.caption ?? ""} />

      <label className="jlf-admin-form__checkbox">
        <input type="checkbox" name="is_published" defaultChecked={defaults?.is_published ?? false} />
        Published
      </label>

      <button type="submit" className="jlf-admin-btn jlf-admin-btn--primary">
        {defaults ? "Update Media Item" : "Create Media Item"}
      </button>
    </form>
  );
}

type HomepageSectionFormProps = {
  action: (formData: FormData) => Promise<void>;
  idPrefix: string;
  defaults?: {
    id: string;
    section_key: string;
    title: string | null;
    subtitle: string | null;
    body: string | null;
    cta_label: string | null;
    cta_href: string | null;
    media_url: string | null;
    media_alt: string | null;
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

function HomepageSectionForm({ action, idPrefix, defaults }: HomepageSectionFormProps) {
  return (
    <form action={action} className="jlf-admin-form">
      {defaults ? <input type="hidden" name="id" value={defaults.id} /> : null}

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_section_key`}>Section Key</label>
      <input className="jlf-admin-form__input" id={`${idPrefix}_section_key`} name="section_key" required defaultValue={defaults?.section_key} />

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_title`}>Title</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_title`} name="title" defaultValue={defaults?.title ?? ""} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_subtitle`}>Subtitle</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_subtitle`} name="subtitle" defaultValue={defaults?.subtitle ?? ""} />
        </div>
      </div>

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_body`}>Body</label>
      <textarea className="jlf-admin-form__textarea" id={`${idPrefix}_body`} name="body" rows={4} defaultValue={defaults?.body ?? ""} />

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_cta_label`}>CTA Label</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_cta_label`} name="cta_label" defaultValue={defaults?.cta_label ?? ""} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_cta_href`}>CTA URL</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_cta_href`} name="cta_href" defaultValue={defaults?.cta_href ?? ""} />
        </div>
      </div>

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_media_url`}>Media URL</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_media_url`} name="media_url" defaultValue={defaults?.media_url ?? ""} />
          <p className="jlf-admin-form__hint">
            For section key <strong>about</strong>, this controls the public About section visual. Use a public HTTPS or site-relative image URL with no humans/faces.
          </p>
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_media_alt`}>Media Alt Text</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_media_alt`} name="media_alt" defaultValue={defaults?.media_alt ?? ""} />
        </div>
      </div>

      <PublishSortFields idPrefix={idPrefix} sortOrder={defaults?.sort_order ?? 0} published={defaults?.is_published ?? false} />
      <SeoFields
        idPrefix={idPrefix}
        defaults={{
          seo_title: defaults?.seo_title ?? "",
          seo_description: defaults?.seo_description ?? "",
          og_title: defaults?.og_title ?? "",
          og_description: defaults?.og_description ?? "",
          og_image: defaults?.og_image ?? "",
          og_image_alt: defaults?.og_image_alt ?? "",
        }}
      />

      <button type="submit" className="jlf-admin-btn jlf-admin-btn--primary">
        {defaults ? "Update Section" : "Create Section"}
      </button>
    </form>
  );
}
