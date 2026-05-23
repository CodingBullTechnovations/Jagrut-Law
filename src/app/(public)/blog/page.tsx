import { PageHeader } from "@/components/public/page-header";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { getPublishedBlogPosts } from "@/lib/supabase/public-content";
import type { Tables } from "@/types/supabase";

export const metadata = buildMetadata({
  title: "Legal Resources & Blog | Jagrut Law Firm",
  description: "Draft legal resources from Jagrut Law Firm. Final legal resources require firm review and approval before publication.",
  canonicalPath: "/blog",
});

async function getPosts(): Promise<Tables<"blog_posts">[]> {
  try {
    return await getPublishedBlogPosts();
  } catch {
    return [];
  }
}

export default async function BlogListingPage() {
  const posts = await getPosts();

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Legal Resources", path: "/blog" },
      ])} />
      <PageHeader 
        title="Legal Resources" 
        subtitle="Insights and updates on Indian law from our legal team."
      />
      
      <section className="jlf-page-content">
        <div className="jlf-container">
          {posts.length > 0 ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "var(--space-2xl)" }}>
              {posts.map((post) => (
                <article key={post.id} className="jlf-glass" style={{ display: "flex", flexDirection: "column", padding: "var(--space-xl)", transition: "transform var(--transition-base)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-md)" }}>
                  <span style={{ fontSize: "var(--text-xs)", color: "var(--color-gold-accent)", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: "600" }}>
                    Legal Resource
                  </span>
                  <span style={{ fontSize: "var(--text-xs)", color: "var(--color-text-muted)" }}>
                    {formatDate(post)}
                  </span>
                </div>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", marginBottom: "var(--space-sm)", lineHeight: "1.3" }}>
                  <Link href={`/blog/${post.slug}`} style={{ color: "var(--color-text-primary)" }}>
                    {post.title}
                  </Link>
                </h2>
                <p style={{ color: "var(--color-text-secondary)", fontSize: "var(--text-sm)", lineHeight: "1.6", marginBottom: "var(--space-xl)", flexGrow: 1 }}>
                  {post.excerpt ?? "Read this published legal resource from Jagrut Law Firm."}
                </p>
                <div style={{ marginTop: "auto" }}>
                  <Link href={`/blog/${post.slug}`} style={{ fontSize: "var(--text-sm)", fontWeight: "600", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                    Read Article &rarr;
                  </Link>
                </div>
              </article>
              ))}
            </div>
          ) : (
            <div className="jlf-home-empty jlf-glass">
              <h2>No legal resources are currently published</h2>
              <p>Published articles will appear here after firm review.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function formatDate(post: Tables<"blog_posts">): string {
  const value = post.published_at ?? post.updated_at;
  if (!value) return "Published resource";
  return new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}
