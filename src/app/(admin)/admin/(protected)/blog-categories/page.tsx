import { AdminPage } from "@/components/admin/admin-page";
import { PublishSortFields } from "@/components/admin/publish-sort-fields";
import { SeoFields } from "@/components/admin/seo-fields";
import { getErrorMessage, getStatusMessage } from "@/lib/admin/flash";
import { listBlogCategories } from "@/lib/admin/content-service";
import {
  createBlogCategoryAction,
  deleteBlogCategoryAction,
  updateBlogCategoryAction,
} from "@/app/(admin)/admin/actions";

type BlogCategoriesPageProps = {
  searchParams: Promise<{ status?: string; error?: string }>;
};

export default async function BlogCategoriesPage({ searchParams }: BlogCategoriesPageProps) {
  const params = await searchParams;
  const rows = await listBlogCategories();

  return (
    <AdminPage
      title="Blog Categories"
      description="Manage category taxonomy used by blog posts."
      statusMessage={getStatusMessage(params.status)}
      errorMessage={getErrorMessage(params.error)}
    >
      <section className="jlf-admin-card">
        <h2 className="jlf-admin-card__title">Create Blog Category</h2>
        <BlogCategoryForm action={createBlogCategoryAction} idPrefix="create_blog_category" />
      </section>

      {rows.length === 0 ? (
        <p className="jlf-admin-empty">No blog categories yet.</p>
      ) : (
        rows.map((row) => (
          <section key={row.id} className="jlf-admin-card">
            <h2 className="jlf-admin-card__title">{row.name}</h2>
            <BlogCategoryForm action={updateBlogCategoryAction} idPrefix={`blog_category_${row.id}`} defaults={row} />
            <form action={deleteBlogCategoryAction}>
              <input type="hidden" name="id" value={row.id} />
              <button type="submit" className="jlf-admin-btn jlf-admin-btn--danger">Delete Category</button>
            </form>
          </section>
        ))
      )}
    </AdminPage>
  );
}

type BlogCategoryFormProps = {
  action: (formData: FormData) => Promise<void>;
  idPrefix: string;
  defaults?: {
    id: string;
    name: string;
    slug: string;
    description: string | null;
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

function BlogCategoryForm({ action, idPrefix, defaults }: BlogCategoryFormProps) {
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

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_description`}>Description</label>
      <textarea className="jlf-admin-form__textarea" id={`${idPrefix}_description`} name="description" rows={3} defaultValue={defaults?.description ?? ""} />

      <PublishSortFields idPrefix={idPrefix} sortOrder={defaults?.sort_order ?? 0} published={defaults?.is_published ?? false} />
      <SeoFields idPrefix={idPrefix} defaults={defaults} />

      <button type="submit" className="jlf-admin-btn jlf-admin-btn--primary">
        {defaults ? "Update Category" : "Create Category"}
      </button>
    </form>
  );
}
