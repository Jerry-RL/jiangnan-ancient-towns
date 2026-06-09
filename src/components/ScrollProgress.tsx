"use client";

import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export const ScrollProgress = () => {
  const progress = useScrollProgress();
  const reduced = useReducedMotion();

  if (reduced) return null;

  return (
    <div
      className="scroll-progress fixed left-0 top-0 z-[60] h-0.5 bg-theme-cinnabar"
      style={{ transform: `scaleX(${progress})` }}
      aria-hidden="true"
    />
  );
};
