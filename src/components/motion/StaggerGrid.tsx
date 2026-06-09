"use client";

import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type StaggerGridProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ul";
};

export const StaggerGrid = ({
  children,
  className = "",
  as = "div",
}: StaggerGridProps) => {
  const reduced = useReducedMotion();
  const { ref, inView } = useInView();
  const Tag = as;

  if (reduced) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement & HTMLUListElement>}
      className={`stagger-grid ${inView ? "stagger-grid-visible" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
};
