"use client";

import Link from "next/link";
import { PageHeader } from "@/components/public/page-header";

export default function AssociateDetailError({ reset }: { reset: () => void }) {
  return (
    <>
      <PageHeader title="Associate Profile" subtitle="We could not load this profile." />
      <section className="jlf-page-content">
        <div className="jlf-container">
          <div className="jlf-associates-empty jlf-glass">
            <h2>Unable to load profile</h2>
            <p>Please try again or return to the associates listing.</p>
            <div className="jlf-associate-profile__actions">
              <button type="button" className="jlf-btn jlf-btn--primary" onClick={reset}>
                Try Again
              </button>
              <Link href="/associates" className="jlf-btn jlf-btn--outline">
                Back to Associates
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
