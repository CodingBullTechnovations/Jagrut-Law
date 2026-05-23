"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { FAQS } from "@/lib/public-content/placeholders";

/** FAQ preview section with accordion. */
export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = useCallback((id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <section id="faqs" className="jlf-section jlf-faq" aria-label="Frequently asked questions">
      <div className="jlf-container">
        <div className="jlf-section-header">
          <span className="jlf-section-header__label">FAQs</span>
          <h2 className="jlf-section-header__title">Frequently Asked Questions</h2>
          <hr className="jlf-divider" />
          <p className="jlf-section-header__subtitle">
            General answers about consultation, confidentiality, website enquiries, and how to prepare for a legal discussion.
          </p>
        </div>

        <div className="jlf-faq__list" role="list">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className={`jlf-faq__item${isOpen ? " jlf-faq__item--open" : ""}`} role="listitem">
                <button
                  id={`question-${faq.id}`}
                  className="jlf-faq__question"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`answer-${faq.id}`}
                  type="button"
                >
                  <span>{faq.question}</span>
                  <svg className="jlf-faq__question-icon" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <line x1="10" y1="4" x2="10" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <line x1="4" y1="10" x2="16" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
                <div id={`answer-${faq.id}`} className="jlf-faq__answer" role="region" aria-labelledby={`question-${faq.id}`}>
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>

        <div className="jlf-faq__cta">
          <Link href="/faqs" className="jlf-btn jlf-btn--outline">
            View All FAQs
          </Link>
        </div>
      </div>
    </section>
  );
}
