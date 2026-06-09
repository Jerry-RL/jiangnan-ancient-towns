"use client";

import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type SectionTitleProps = {
  title: string;
  subtitle?: string;
  accentColor?: string;
  align?: "left" | "center";
};

export const SectionTitle = ({
  title,
  subtitle,
  accentColor = "#c9a962",
  align = "center",
}: SectionTitleProps) => {
  const { ref, inView } = useInView({ threshold: 0.3 });
  const reduced = useReducedMotion();
  const animate = !reduced && inView;

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`mb-12 ${align === "center" ? "text-center" : "text-left"}`}
    >
      <div
        className={`mb-3 flex items-center gap-4 ${align === "center" ? "justify-center" : ""}`}
      >
        <span
          className={`h-px w-12 ${animate ? "title-line" : reduced ? "" : "scale-x-0"}`}
          style={{ background: `linear-gradient(90deg, transparent, ${accentColor})` }}
          aria-hidden="true"
        />
        <span
          className="font-serif text-xs tracking-[0.4em]"
          style={{ color: accentColor }}
        >
          {subtitle ?? "胜景"}
        </span>
        <span
          className={`h-px w-12 ${animate ? "title-line-right" : reduced ? "" : "scale-x-0"}`}
          style={{ background: `linear-gradient(90deg, ${accentColor}, transparent)` }}
          aria-hidden="true"
        />
      </div>
      <h2 className="font-serif text-3xl font-bold tracking-widest text-theme-ink md:text-4xl">
        {title}
      </h2>
    </div>
  );
};

