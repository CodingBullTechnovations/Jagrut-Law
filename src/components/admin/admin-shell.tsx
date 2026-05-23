import type { ReactNode } from "react";
import Link from "next/link";

type AdminShellProps = {
  children: ReactNode;
  userEmail?: string;
  onLogout: (formData: FormData) => Promise<void>;
};

const NAV_ITEMS = [
  { href: "/admin/dashboard", label: "Overview" },
  { href: "/admin/site-settings", label: "Site Settings" },
  { href: "/admin/homepage", label: "Homepage Sections" },
  { href: "/admin/associates", label: "Associates" },
  { href: "/admin/practice-areas", label: "Practice Areas" },
  { href: "/admin/service-pages", label: "Service Pages" },
  { href: "/admin/blog-categories", label: "Blog Categories" },
  { href: "/admin/blog-posts", label: "Blog Posts" },
  { href: "/admin/faqs", label: "FAQs" },
  { href: "/admin/testimonials", label: "Testimonials" },
  { href: "/admin/team", label: "Team Profiles" },
  { href: "/admin/media", label: "Media Assets" },
] as const;

export function AdminShell({ children, userEmail, onLogout }: AdminShellProps) {
  return (
    <div className="jlf-admin-shell">
      <aside className="jlf-admin-sidebar">
        <div className="jlf-admin-brand">Jagrut Admin</div>
        <nav className="jlf-admin-nav" aria-label="Admin navigation">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="jlf-admin-nav__link">
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="jlf-admin-main">
        <header className="jlf-admin-topbar">
          <p className="jlf-admin-topbar__user">
            Signed in as <strong>{userEmail ?? "admin user"}</strong>
          </p>
          <form action={onLogout}>
            <button className="jlf-admin-btn jlf-admin-btn--muted" type="submit">
              Sign out
            </button>
          </form>
        </header>
        <div className="jlf-admin-content">{children}</div>
      </div>
    </div>
  );
}
