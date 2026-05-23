import Link from "next/link";
import { AdminPage } from "@/components/admin/admin-page";
import { getStatusMessage, getErrorMessage } from "@/lib/admin/flash";
import { getDashboardMetrics } from "@/lib/admin/content-service";

type DashboardPageProps = {
  searchParams: Promise<{
    status?: string;
    error?: string;
  }>;
};

export default async function AdminDashboardPage({ searchParams }: DashboardPageProps) {
  const params = await searchParams;
  const metrics = await getDashboardMetrics();

  return (
    <AdminPage
      title="Admin Dashboard"
      description="Manage approved content only. Layout structure, schema, security policies, auth logic, and deployment settings are out of scope."
      statusMessage={getStatusMessage(params.status)}
      errorMessage={getErrorMessage(params.error)}
    >
      <div className="jlf-admin-grid">
        {metrics.map((metric) => (
          <article key={metric.key} className="jlf-admin-card">
            <h2 className="jlf-admin-card__title">{metric.label}</h2>
            <p className="jlf-admin-card__metric">{metric.total}</p>
            <p className="jlf-admin-card__meta">Published: {metric.published}</p>
          </article>
        ))}
      </div>

      <section className="jlf-admin-card">
        <h2 className="jlf-admin-card__title">Quick Links</h2>
        <div className="jlf-admin-quicklinks">
          <Link href="/admin/site-settings" className="jlf-admin-btn jlf-admin-btn--muted">Site Settings</Link>
          <Link href="/admin/homepage" className="jlf-admin-btn jlf-admin-btn--muted">Homepage Sections</Link>
          <Link href="/admin/associates" className="jlf-admin-btn jlf-admin-btn--muted">Associates</Link>
          <Link href="/admin/practice-areas" className="jlf-admin-btn jlf-admin-btn--muted">Practice Areas</Link>
          <Link href="/admin/service-pages" className="jlf-admin-btn jlf-admin-btn--muted">Service Pages</Link>
          <Link href="/admin/blog-categories" className="jlf-admin-btn jlf-admin-btn--muted">Blog Categories</Link>
          <Link href="/admin/blog-posts" className="jlf-admin-btn jlf-admin-btn--muted">Blog Posts</Link>
          <Link href="/admin/faqs" className="jlf-admin-btn jlf-admin-btn--muted">FAQs</Link>
          <Link href="/admin/testimonials" className="jlf-admin-btn jlf-admin-btn--muted">Testimonials</Link>
          <Link href="/admin/team" className="jlf-admin-btn jlf-admin-btn--muted">Team Profiles</Link>
          <Link href="/admin/media" className="jlf-admin-btn jlf-admin-btn--muted">Media Assets</Link>
        </div>
      </section>
    </AdminPage>
  );
}
