"use client";

import Image from "next/image";
import { useEffect, useId, useMemo, useState } from "react";

type HomepageMediaItem = {
  id?: string;
  image_url: string;
  alt_text: string;
  caption?: string | null;
};

type HomepageMediaSliderProps = {
  items: HomepageMediaItem[];
  className: string;
  imageClassName: string;
  fallbackClassName?: string;
  fallbackLabel?: string;
  ariaLabel: string;
  intervalMs?: number;
};

export function HomepageMediaSlider({
  items,
  className,
  imageClassName,
  fallbackClassName,
  fallbackLabel,
  ariaLabel,
  intervalMs = 6500,
}: HomepageMediaSliderProps) {
  const sliderId = useId();
  const slides = useMemo(() => items.filter((item) => item.image_url && item.alt_text), [items]);
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMultiple = slides.length > 1;

  useEffect(() => {
    if (!hasMultiple) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [hasMultiple, intervalMs, slides.length]);

  if (slides.length === 0) {
    return fallbackClassName ? <div className={fallbackClassName} aria-hidden="true" /> : null;
  }

  const goPrevious = () => setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((current) => (current + 1) % slides.length);

  return (
    <div
      id={sliderId}
      className={`${className} jlf-media-slider`}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      {slides.map((item, index) => (
        <Image
          key={item.id ?? item.image_url}
          src={item.image_url}
          alt={item.alt_text}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={`${imageClassName} jlf-media-slider__image${index === activeIndex ? " is-active" : ""}`}
          priority={index === 0}
          aria-hidden={index === activeIndex ? undefined : true}
        />
      ))}
      {fallbackLabel ? <span className="jlf-media-slider__fallback-label">{fallbackLabel}</span> : null}
      {slides[activeIndex]?.caption ? <span className="jlf-media-slider__caption">{slides[activeIndex].caption}</span> : null}
      {hasMultiple ? (
        <div className="jlf-media-slider__controls" aria-controls={sliderId}>
          <button type="button" onClick={goPrevious} aria-label={`Show previous image in ${ariaLabel}`}>
            ←
          </button>
          <button type="button" onClick={goNext} aria-label={`Show next image in ${ariaLabel}`}>
            →
          </button>
        </div>
      ) : null}
    </div>
  );
}
