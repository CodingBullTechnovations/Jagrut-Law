"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export type PracticeSpotlightItem = {
  title: string;
  summary: string;
  href: string;
  scope: string;
  cue: string;
  imageUrl: string;
  imageAlt: string;
};

type PracticeSpotlightProps = {
  items: PracticeSpotlightItem[];
};

export function PracticeSpotlight({ items }: PracticeSpotlightProps) {
  const slides = useMemo(() => items.filter((item) => item.title && item.href), [items]);
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMultiple = slides.length > 1;
  const active = slides[activeIndex] ?? slides[0];

  useEffect(() => {
    if (!hasMultiple) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [hasMultiple, slides.length]);

  if (!active) return null;

  const goPrevious = () => setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((current) => (current + 1) % slides.length);

  return (
    <article className="jlf-practice__feature" aria-label="Rotating practice area spotlight">
      <div className="jlf-practice__feature-media" aria-hidden="true">
        {slides.map((item, index) => (
          <Image
            key={`${item.href}-${item.imageUrl}`}
            src={item.imageUrl}
            alt=""
            fill
            sizes="(max-width: 1023px) 100vw, 44vw"
            className={index === activeIndex ? "is-active" : ""}
            priority={index === 0}
          />
        ))}
      </div>
      <div className="jlf-practice__feature-content">
        <span className="jlf-practice__eyebrow">Featured Legal Division</span>
        <h3>{active.title}</h3>
        <p>{active.summary}</p>
        <div className="jlf-practice__feature-meta" aria-label={`${active.title} details`}>
          <span>{active.scope}</span>
          <span>{active.cue}</span>
        </div>
        <Link href={active.href} className="jlf-practice__feature-link">
          View Practice Area
        </Link>
      </div>
      <div className="jlf-practice__compass" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      {hasMultiple ? (
        <div className="jlf-practice__spotlight-controls">
          <button type="button" onClick={goPrevious} aria-label="Show previous practice area spotlight">←</button>
          <span aria-live="polite">{String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
          <button type="button" onClick={goNext} aria-label="Show next practice area spotlight">→</button>
        </div>
      ) : null}
    </article>
  );
}
