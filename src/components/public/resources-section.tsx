import Link from "next/link";
import { getPublishedBlogPosts } from "@/lib/supabase/public-content";
import type { Tables } from "@/types/supabase";

async function getLatestPosts(): Promise<Tables<"blog_posts">[]> {
  try {
    const posts = await getPublishedBlogPosts();
    return posts.slice(0, 3);
  } catch {
    return [];
  }
}

/** Legal resources / blog preview section. */
export async function ResourcesSection() {
  const posts = await getLatestPosts();

  return (
    <section id="resources" className="jlf-section jlf-resources" aria-label="Legal resources and articles">
      <div className="jlf-container">
        <div className="jlf-section-header">
          <span className="jlf-section-header__label">Legal Resources</span>
          <h2 className="jlf-section-header__title">Insights &amp; Articles</h2>
          <hr className="jlf-divider" />
          <p className="jlf-section-header__subtitle">
            Published legal resources from the firm. Content is general information and not legal advice.
          </p>
        </div>

        {posts.length > 0 ? (
          <div className="jlf-resources__grid">
            {posts.map((post, index) => (
              <article key={post.id} className={index === 0 ? "jlf-resources__card jlf-resources__card--featured" : "jlf-resources__card"}>
                <div className="jlf-resources__card-body">
                  <span className="jlf-resources__card-category">{index === 0 ? "Featured Resource" : "Legal Resource"}</span>
                  <h3 className="jlf-resources__card-title">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  {post.excerpt ? <p className="jlf-resources__card-excerpt">{post.excerpt}</p> : null}
                  <span className="jlf-resources__card-meta">
                    {post.published_at ? new Date(post.published_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "Published resource"}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="jlf-home-empty jlf-glass">
            <h3>Legal resources will be published after firm review.</h3>
            <p>No approved articles are currently available for homepage display.</p>
          </div>
        )}

        <div className="jlf-resources__cta">
          <Link href="/blog" className="jlf-btn jlf-btn--outline">
            View All Legal Resources
          </Link>
        </div>
      </div>
    </section>
  );
}
