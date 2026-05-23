import { AdminPage } from "@/components/admin/admin-page";
import { PublishSortFields } from "@/components/admin/publish-sort-fields";
import { SeoFields } from "@/components/admin/seo-fields";
import { getErrorMessage, getStatusMessage } from "@/lib/admin/flash";
import { listBlogCategories, listBlogPosts } from "@/lib/admin/content-service";
import {
  createBlogPostAction,
  deleteBlogPostAction,
  updateBlogPostAction,
} from "@/app/(admin)/admin/actions";

type BlogPostsPageProps = {
  searchParams: Promise<{ status?: string; error?: string }>;
};

export default async function AdminBlogPostsPage({ searchParams }: BlogPostsPageProps) {
  const params = await searchParams;
  const [posts, categories] = await Promise.all([listBlogPosts(), listBlogCategories()]);
  const categoryMap = new Map(categories.map((category) => [category.id, category.name]));

  return (
    <AdminPage
      title="Blog Posts"
      description="Manage article metadata, content drafts, SEO fields, publish controls, and category links."
      statusMessage={getStatusMessage(params.status)}
      errorMessage={getErrorMessage(params.error)}
    >
      <section className="jlf-admin-card">
        <h2 className="jlf-admin-card__title">Create Blog Post</h2>
        <BlogPostForm action={createBlogPostAction} idPrefix="create_blog_post" categories={categories} />
      </section>

      {posts.length === 0 ? (
        <p className="jlf-admin-empty">No blog posts yet.</p>
      ) : (
        posts.map((post) => (
          <section key={post.id} className="jlf-admin-card">
            <h2 className="jlf-admin-card__title">{post.title}</h2>
            <p className="jlf-admin-card__meta">
              Category: {post.category_id ? categoryMap.get(post.category_id) ?? "Unknown" : "Unlinked"}
            </p>
            <BlogPostForm action={updateBlogPostAction} idPrefix={`blog_post_${post.id}`} defaults={post} categories={categories} />
            <form action={deleteBlogPostAction}>
              <input type="hidden" name="id" value={post.id} />
              <button type="submit" className="jlf-admin-btn jlf-admin-btn--danger">Delete Post</button>
            </form>
          </section>
        ))
      )}
    </AdminPage>
  );
}

type CategoryOption = {
  id: string;
  name: string;
};

type BlogPostFormProps = {
  action: (formData: FormData) => Promise<void>;
  idPrefix: string;
  categories: CategoryOption[];
  defaults?: {
    id: string;
    category_id: string | null;
    title: string;
    slug: string;
    excerpt: string | null;
    content: string;
    cover_image: string | null;
    cover_image_alt: string | null;
    published_at: string | null;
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

function BlogPostForm({ action, idPrefix, categories, defaults }: BlogPostFormProps) {
  const publishedAt = defaults?.published_at
    ? new Date(defaults.published_at).toISOString().slice(0, 16)
    : "";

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

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_category_id`}>Category</label>
      <select className="jlf-admin-form__input" id={`${idPrefix}_category_id`} name="category_id" defaultValue={defaults?.category_id ?? ""}>
        <option value="">Unlinked</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>{category.name}</option>
        ))}
      </select>

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_excerpt`}>Excerpt</label>
      <textarea className="jlf-admin-form__textarea" id={`${idPrefix}_excerpt`} name="excerpt" rows={3} defaultValue={defaults?.excerpt ?? ""} />

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_content`}>Content</label>
      <textarea className="jlf-admin-form__textarea" id={`${idPrefix}_content`} name="content" rows={7} required defaultValue={defaults?.content ?? ""} />

      <div className="jlf-admin-form__row">
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_cover_image`}>Cover Image URL</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_cover_image`} name="cover_image" defaultValue={defaults?.cover_image ?? ""} />
        </div>
        <div>
          <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_cover_image_alt`}>Cover Image Alt</label>
          <input className="jlf-admin-form__input" id={`${idPrefix}_cover_image_alt`} name="cover_image_alt" defaultValue={defaults?.cover_image_alt ?? ""} />
        </div>
      </div>

      <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_published_at`}>Published At</label>
      <input className="jlf-admin-form__input" id={`${idPrefix}_published_at`} name="published_at" type="datetime-local" defaultValue={publishedAt} />

      <PublishSortFields idPrefix={idPrefix} sortOrder={defaults?.sort_order ?? 0} published={defaults?.is_published ?? false} />
      <SeoFields idPrefix={idPrefix} defaults={defaults} />

      <button type="submit" className="jlf-admin-btn jlf-admin-btn--primary">
        {defaults ? "Update Post" : "Create Post"}
      </button>
    </form>
  );
}
