"use client";

import { PageHeader } from "@/components/public/page-header";

export default function AssociatesError({ reset }: { reset: () => void }) {
  return (
    <>
      <PageHeader title="Associates" subtitle="We could not load associate profiles." />
      <section className="jlf-page-content">
        <div className="jlf-container">
          <div className="jlf-associates-empty jlf-glass">
            <h2>Unable to load associates</h2>
            <p>Please try again. If the issue continues, contact the firm directly.</p>
            <button type="button" className="jlf-btn jlf-btn--primary" onClick={reset}>
              Try Again
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
