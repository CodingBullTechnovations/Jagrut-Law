interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

/** Reusable cinematic header for inner pages without person imagery. */
export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header className="jlf-page-header">
      <div className="jlf-page-header__bg" aria-hidden="true" />
      <div className="jlf-page-header__overlay" />
      <div className="jlf-container">
        <div className="jlf-page-header__content">
          <h1 className="jlf-page-header__title">{title}</h1>
          {subtitle && <p className="jlf-page-header__subtitle">{subtitle}</p>}
        </div>
      </div>
    </header>
  );
}
