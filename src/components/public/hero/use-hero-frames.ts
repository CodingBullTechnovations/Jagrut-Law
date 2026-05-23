"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const TOTAL_FRAMES = 88;
const TOTAL_STAGES = 5;

type ScrollMetrics = {
  trackTop: number;
  scrollableDistance: number;
};

/** Subscribe to the prefers-reduced-motion media query reactively. */
function subscribeToReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

/**
 * Drives the scroll-based hero cinematic progress and text stages.
 *
 * - Maps container scroll progress to a normalized frame progress and active stage.
 * - Respects `prefers-reduced-motion` by freezing on the first frame and stage.
 */
export function useHeroFrames() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const containerRef = useRef<HTMLElement>(null);

  const [activeFrame, setActiveFrame] = useState(1);
  const [activeStage, setActiveStage] = useState(1);
  const activeFrameRef = useRef(1);
  const activeStageRef = useRef(1);
  const rafRef = useRef<number | null>(null);
  const metricsRef = useRef<ScrollMetrics>({ trackTop: 0, scrollableDistance: 1 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const measureTrack = () => {
      const container = containerRef.current;
      if (!container) return;

      metricsRef.current = {
        trackTop: container.getBoundingClientRect().top + window.scrollY,
        scrollableDistance: Math.max(1, container.offsetHeight - window.innerHeight),
      };
    };

    const commitScrollState = () => {
      rafRef.current = null;

      const { trackTop, scrollableDistance } = metricsRef.current;
      let progress = (window.scrollY - trackTop) / scrollableDistance;
      progress = Math.max(0, Math.min(1, progress));

      const nextFrame = Math.min(TOTAL_FRAMES, Math.floor(progress * (TOTAL_FRAMES - 1)) + 1);
      const nextStage = Math.min(TOTAL_STAGES, Math.floor(progress * TOTAL_STAGES) + 1);

      if (activeStageRef.current !== nextStage) {
        activeStageRef.current = nextStage;
        setActiveStage(nextStage);
      }

      if (activeFrameRef.current !== nextFrame) {
        activeFrameRef.current = nextFrame;
        setActiveFrame(nextFrame);
      }
    };

    const scheduleScrollState = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(commitScrollState);
    };

    const handleResize = () => {
      measureTrack();
      scheduleScrollState();
    };

    measureTrack();
    scheduleScrollState();
    window.addEventListener("scroll", scheduleScrollState, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("orientationchange", handleResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleScrollState);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [prefersReducedMotion]);

  const resolvedActiveFrame = prefersReducedMotion ? 1 : activeFrame;

  return {
    containerRef,
    activeFrame: resolvedActiveFrame,
    activeStage: prefersReducedMotion ? 1 : activeStage,
    frameProgress: (resolvedActiveFrame - 1) / Math.max(1, TOTAL_FRAMES - 1),
    prefersReducedMotion,
  };
}
