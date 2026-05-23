"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useHeroFrames } from "./use-hero-frames";

const NARRATIVE_STAGES = [
  {
    stage: 1,
    label: "Primary Services",
    meta: "Confidential Consultation",
    title: "Legal Guidance for Family, Property, Consumer & Civil Matters",
    text: "Jagrut Law Firm provides clear, practical legal support for individuals, families, and businesses seeking reliable guidance in Ahmedabad and Gujarat.",
    showCta: true,
  },
  {
    stage: 2,
    label: "Practice Division",
    meta: "Matter Review",
    title: "Property & Civil Matters",
    text: "Structured legal guidance for property disputes, civil claims, agreements, notices, and documentation.",
    showCta: false,
  },
  {
    stage: 3,
    label: "Practice Division",
    meta: "Family Proceedings",
    title: "Family Law & Mutual Divorce",
    text: "Confidential support for family disputes, mutual divorce, maintenance, and settlement-focused matters.",
    showCta: false,
  },
  {
    stage: 4,
    label: "Practice Division",
    meta: "Dispute Resolution",
    title: "Consumer & Business Disputes",
    text: "Practical legal support for consumer complaints, service disputes, business notices, and recovery-related concerns.",
    showCta: false,
  },
  {
    stage: 5,
    label: "Practice Division",
    meta: "Cross-Border Support",
    title: "NRI & International Client Support",
    text: "India-focused legal assistance for clients managing family, property, or documentation matters from outside India.",
    showCta: false,
  },
];

const PRACTICE_CHIPS = [
  "Family Law",
  "Mutual Divorce",
  "Property Disputes",
  "Consumer Matters",
  "Civil Litigation",
  "NRI Legal Help",
] as const;

export function HeroSection() {
  const { containerRef, activeStage, frameProgress, prefersReducedMotion } = useHeroFrames();
  const activeContent = NARRATIVE_STAGES.find((stage) => stage.stage === activeStage) ?? NARRATIVE_STAGES[0];
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const markReady = () => setIsVideoReady(true);
    const markUnavailable = () => setIsVideoReady(false);

    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
      markReady();
    }

    video.addEventListener("loadedmetadata", markReady);
    video.addEventListener("canplay", markReady);
    video.addEventListener("error", markUnavailable);
    video.load();

    return () => {
      video.removeEventListener("loadedmetadata", markReady);
      video.removeEventListener("canplay", markReady);
      video.removeEventListener("error", markUnavailable);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const syncVideoTime = () => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return;
      try {
        video.currentTime = prefersReducedMotion ? 0 : frameProgress * video.duration;
      } catch {
        setIsVideoReady(false);
      }
    };

    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
      syncVideoTime();
      return;
    }

    video.addEventListener("loadedmetadata", syncVideoTime, { once: true });
    return () => video.removeEventListener("loadedmetadata", syncVideoTime);
  }, [frameProgress, prefersReducedMotion]);

  return (
    <section id="hero" className="jlf-hero-container" ref={containerRef} aria-label="Jagrut Law Firm legal services narrative">
      <div className="jlf-hero">
        {/* Frame canvas */}
        <div className="jlf-hero__canvas" aria-hidden="true">
          <Image
            className="jlf-hero__poster"
            src="/hero/hero-poster.jpg"
            alt=""
            fill
            sizes="100vw"
            loading="eager"
          />
          <video
            ref={videoRef}
            className={`jlf-hero__frame${isVideoReady ? " jlf-hero__frame--active" : ""}`}
            src="/hero/courtroom-journey.mp4"
            poster="/hero/hero-poster.jpg"
            preload="auto"
            muted
            playsInline
          />
        </div>

        {/* Cinematic overlays */}
        <div className="jlf-hero__overlay" />
        <div className="jlf-hero__text-safety-mask" aria-hidden="true" />
        <div className="jlf-hero__rule-layer" aria-hidden="true" />
        <div className="jlf-hero__vignette" />

        {/* Content Stages */}
        <div className="jlf-hero__foreground">
          <div className="jlf-hero__content-wrapper">
            {NARRATIVE_STAGES.map((content) => {
              const isActive = content.stage === activeStage;
              const HeadingTag = content.stage === 1 ? "h1" : "h2";
              if (prefersReducedMotion && content.stage !== 1) return null;

              return (
                <div 
                  key={content.stage} 
                  className={`jlf-hero__content${isActive ? " jlf-hero__content--active" : ""}`}
                  aria-hidden={!isActive}
                >
                  <div className="jlf-hero__eyebrow-row">
                    <span className="jlf-hero__eyebrow-line" aria-hidden="true" />
                    <p className="jlf-hero__eyebrow">Woman-led Law Firm in Ahmedabad</p>
                  </div>
                  <div className="jlf-hero__meta-row">
                    <p className="jlf-hero__tagline">Advocates &amp; Legal Consultants</p>
                    <p className="jlf-hero__stage-count">{String(content.stage).padStart(2, "0")} / 05</p>
                  </div>
                  <p className="jlf-hero__division">{content.label}</p>
                  <HeadingTag className="jlf-hero__title">
                    {content.title}
                  </HeadingTag>
                  <p className="jlf-hero__description">
                    {content.text}
                  </p>
                  {content.showCta && (
                    <>
                      <div className="jlf-hero__actions">
                        <Link href="/contact" className="jlf-btn jlf-btn--primary">
                          Request Legal Consultation
                        </Link>
                        <Link href="/practice-areas" className="jlf-btn jlf-btn--outline">
                          View Practice Areas
                        </Link>
                      </div>
                      <ul className="jlf-hero__chips" aria-label="Practice focus areas">
                        {PRACTICE_CHIPS.map((chip) => (
                          <li key={chip} className="jlf-hero__chip">
                            {chip}
                          </li>
                        ))}
                      </ul>
                      <p className="jlf-hero__trustline">
                        Ahmedabad-based legal support • Clear communication • Confidential enquiry handling
                      </p>
                    </>
                  )}
                  {!content.showCta && (
                    <div className="jlf-hero__actions">
                      <Link href="/contact" className="jlf-btn jlf-btn--primary">
                        Request Legal Consultation
                      </Link>
                      <Link href="/practice-areas" className="jlf-btn jlf-btn--outline">
                        View Practice Areas
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <aside className="jlf-hero__stage-panel" aria-label="Current hero stage">
            <div className="jlf-hero__stage-panel-top">
              <span>{String(activeContent.stage).padStart(2, "0")}</span>
              <span>05</span>
            </div>
            <p className="jlf-hero__stage-panel-label">{activeContent.meta}</p>
            <ol className="jlf-hero__stage-rail" aria-hidden="true">
              {NARRATIVE_STAGES.map((stage) => (
                <li
                  key={stage.stage}
                  className={stage.stage === activeStage ? "jlf-hero__stage-rail-item jlf-hero__stage-rail-item--active" : "jlf-hero__stage-rail-item"}
                >
                  <span>{String(stage.stage).padStart(2, "0")}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        {/* Scroll indicator (only visible on stage 1) */}
        <div 
          className={`jlf-hero__scroll-hint${activeStage === 1 ? " jlf-hero__scroll-hint--active" : ""}`} 
          aria-hidden="true"
        >
          <span className="jlf-hero__scroll-text">Scroll to explore</span>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}
