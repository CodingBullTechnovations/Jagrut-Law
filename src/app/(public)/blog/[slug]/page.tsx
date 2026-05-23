import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/public/page-header";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildArticleSchema, buildBreadcrumbSchema } from "@/lib/seo/schema";
import { getPublishedBlogPostBySlug, getPublishedBlogPosts } from "@/lib/supabase/public-content";
import { isValidSlug } from "@/lib/validations/slug";
import type { Tables } from "@/types/supabase";

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const posts = await getPublishedBlogPosts();
    return posts.filter((post) => isValidSlug(post.slug)).map((post) => ({ slug: post.slug }));
  } catch {
    return [];
  }
}

async function loadPost(slug: string): Promise<Tables<"blog_posts"> | null> {
  try {
    return await getPublishedBlogPostBySlug(slug);
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = isValidSlug(slug) ? await loadPost(slug) : null;

  if (!post) {
    return buildMetadata({
      title: "Article Not Found | Jagrut Law Firm",
      canonicalPath: "/blog",
      noIndex: true,
    });
  }

  return buildMetadata({
    title: post.seo_title ?? `${post.title} | Jagrut Law Firm`,
    description: post.seo_description ?? post.excerpt ?? "Published legal resource from Jagrut Law Firm.",
    canonicalPath: `/blog/${post.slug}`,
    ogTitle: post.og_title ?? post.seo_title ?? `${post.title} | Jagrut Law Firm`,
    ogDescription: post.og_description ?? post.seo_description ?? post.excerpt ?? undefined,
    ogImage: post.og_image ?? post.cover_image ?? undefined,
    ogImageAlt: post.og_image_alt ?? post.cover_image_alt ?? undefined,
    type: "article",
  });
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = isValidSlug(slug) ? await loadPost(slug) : null;

  if (!post) {
    notFound();
  }

  const paragraphs = splitContent(post.content);
  const description = post.excerpt ?? "Published legal resource from Jagrut Law Firm.";

  return (
    <>
      <JsonLd data={[
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Legal Resources", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]),
        buildArticleSchema({
          title: post.title,
          description,
          path: `/blog/${post.slug}`,
          datePublished: post.published_at ?? post.created_at,
          dateModified: post.updated_at,
        }),
      ]} />
      <PageHeader title={post.title} subtitle={description} />

      <section className="jlf-page-content">
        <div className="jlf-container" style={{ maxWidth: "800px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-md)", alignItems: "center", paddingBottom: "var(--space-lg)", borderBottom: "1px solid var(--color-border)", marginBottom: "var(--space-2xl)" }}>
            <span style={{ color: "var(--color-gold-accent)", fontWeight: "600", fontSize: "var(--text-sm)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Legal Resource
            </span>
            <span style={{ color: "var(--color-text-muted)" }} aria-hidden="true">|</span>
            <span style={{ color: "var(--color-text-secondary)", fontSize: "var(--text-sm)" }}>
              {formatDate(post)}
            </span>
          </div>

          <article className="jlf-rich-text">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </article>

          <div style={{ marginTop: "var(--space-4xl)", paddingTop: "var(--space-xl)", borderTop: "1px solid var(--color-border)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "var(--space-lg)", flexWrap: "wrap" }}>
            <Link href="/blog" className="jlf-btn jlf-btn--outline">
              &larr; Back to Articles
            </Link>
            <span style={{ color: "var(--color-text-muted)", fontSize: "var(--text-sm)" }}>
              Informational draft only. Not legal advice.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}

function splitContent(value: string): string[] {
  return value
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function formatDate(post: Tables<"blog_posts">): string {
  const value = post.published_at ?? post.updated_at;
  return new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}
