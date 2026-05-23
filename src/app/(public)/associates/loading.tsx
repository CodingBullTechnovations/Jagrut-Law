import { PageHeader } from "@/components/public/page-header";

export default function AssociatesLoading() {
  return (
    <>
      <PageHeader title="Associates" subtitle="Loading associate profiles." />
      <section className="jlf-page-content">
        <div className="jlf-container">
          <div className="jlf-associates-empty jlf-glass">
            <h2>Loading associates</h2>
            <p>Please wait while published associate profiles are prepared.</p>
          </div>
        </div>
      </section>
    </>
  );
}
