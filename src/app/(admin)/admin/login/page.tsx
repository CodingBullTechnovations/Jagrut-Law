import { buildMetadata } from "@/lib/seo/metadata";
import { getCurrentUser } from "@/lib/security/auth";
import { redirect } from "next/navigation";
import { loginAction } from "@/app/(admin)/admin/actions";
import { getErrorMessage, getStatusMessage } from "@/lib/admin/flash";

export const metadata = buildMetadata({ title: "Admin Login | Jagrut Law Firm", canonicalPath: "/admin/login" });

type AdminLoginPageProps = {
  searchParams: Promise<{
    error?: string;
    status?: string;
  }>;
};

export default async function AdminLoginPage({ searchParams }: AdminLoginPageProps) {
  const user = await getCurrentUser();
  if (user?.app_metadata?.role === "admin") {
    redirect("/admin/dashboard");
  }

  const params = await searchParams;
  const errorMessage = getErrorMessage(params.error);
  const statusMessage = getStatusMessage(params.status);

  return (
    <main className="jlf-admin-auth">
      <section className="jlf-admin-auth__card">
        <h1 className="jlf-admin-auth__title">Admin Sign In</h1>
        <p className="jlf-admin-auth__subtitle">
          Sign in with an approved Supabase admin account.
        </p>

        {statusMessage ? <p className="jlf-admin-alert jlf-admin-alert--success">{statusMessage}</p> : null}
        {errorMessage ? <p className="jlf-admin-alert jlf-admin-alert--error">{errorMessage}</p> : null}

        <form action={loginAction} className="jlf-admin-form">
          <label className="jlf-admin-form__label" htmlFor="email">Email</label>
          <input className="jlf-admin-form__input" id="email" name="email" type="email" required />

          <label className="jlf-admin-form__label" htmlFor="password">Password</label>
          <input className="jlf-admin-form__input" id="password" name="password" type="password" required />

          <button type="submit" className="jlf-admin-btn jlf-admin-btn--primary">
            Sign in
          </button>
        </form>
      </section>
    </main>
  );
}
