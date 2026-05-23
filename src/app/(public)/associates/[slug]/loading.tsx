import { PageHeader } from "@/components/public/page-header";

export default function AssociateDetailLoading() {
  return (
    <>
      <PageHeader title="Associate Profile" subtitle="Loading profile details." />
      <section className="jlf-page-content">
        <div className="jlf-container">
          <div className="jlf-associates-empty jlf-glass">
            <h2>Loading profile</h2>
            <p>Please wait while the associate profile is prepared.</p>
          </div>
        </div>
      </section>
    </>
  );
}
