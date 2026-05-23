type SeoDefaults = {
  seo_title?: string | null;
  seo_description?: string | null;
  og_title?: string | null;
  og_description?: string | null;
  og_image?: string | null;
  og_image_alt?: string | null;
};

type SeoFieldsProps = {
  idPrefix: string;
  defaults?: SeoDefaults;
};

export function SeoFields({ idPrefix, defaults }: SeoFieldsProps) {
  return (
    <>
      <h3 className="jlf-admin-subtitle">SEO Fields</h3>
      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_seo_title`}>SEO Title</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_seo_title`} name="seo_title" defaultValue={defaults?.seo_title ?? ""} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_og_title`}>OG Title</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_og_title`} name="og_title" defaultValue={defaults?.og_title ?? ""} />
        </div>
      </div>

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_seo_description`}>SEO Description</label>
      <textarea className="jlf-admin-form__textarea" id={`${idPrefix}_seo_description`} name="seo_description" rows={3} defaultValue={defaults?.seo_description ?? ""} />

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_og_description`}>OG Description</label>
      <textarea className="jlf-admin-form__textarea" id={`${idPrefix}_og_description`} name="og_description" rows={3} defaultValue={defaults?.og_description ?? ""} />

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_og_image`}>OG Image URL</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_og_image`} name="og_image" defaultValue={defaults?.og_image ?? ""} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_og_image_alt`}>OG Image Alt</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_og_image_alt`} name="og_image_alt" defaultValue={defaults?.og_image_alt ?? ""} />
        </div>
      </div>
    </>
  );
}
