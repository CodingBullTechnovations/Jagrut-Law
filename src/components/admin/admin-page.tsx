import type { ReactNode } from "react";

type AdminPageProps = {
  title: string;
  description?: string;
  children: ReactNode;
  statusMessage?: string;
  errorMessage?: string;
};

export function AdminPage({ title, description, children, statusMessage, errorMessage }: AdminPageProps) {
  return (
    <section className="jlf-admin-page">
      <header className="jlf-admin-page__header">
        <h1 className="jlf-admin-page__title">{title}</h1>
        {description ? <p className="jlf-admin-page__description">{description}</p> : null}
      </header>

      {statusMessage ? <div className="jlf-admin-alert jlf-admin-alert--success">{statusMessage}</div> : null}
      {errorMessage ? <div className="jlf-admin-alert jlf-admin-alert--error">{errorMessage}</div> : null}

      {children}
    </section>
  );
}
