"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type HeroContentProps = {
  children: React.ReactNode;
  className?: string;
  animateKey?: string;
};

export const HeroContent = ({
  children,
  className = "",
  animateKey,
}: HeroContentProps) => {
  const reduced = useReducedMotion();
  const [key, setKey] = useState(animateKey ?? "init");

  useEffect(() => {
    if (animateKey) setKey(animateKey);
  }, [animateKey]);

  const animClass = reduced ? "" : "hero-content-enter";

  return (
    <div key={key} className={`${animClass} ${className}`.trim()}>
      {children}
    </div>
  );
};
