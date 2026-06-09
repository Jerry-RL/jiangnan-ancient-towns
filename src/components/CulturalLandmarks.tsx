"use client";

import type { CulturalLandmark } from "@/data/towns";
import { SectionTitle } from "@/components/SectionTitle";
import { StaggerGrid } from "@/components/motion/StaggerGrid";

type CulturalLandmarksProps = {
  landmarks: CulturalLandmark[];
  accent: string;
};

export const CulturalLandmarks = ({
  landmarks,
  accent,
}: CulturalLandmarksProps) => {
  return (
    <section id="landmarks" className="mx-auto max-w-7xl px-6 py-20">
      <SectionTitle
        title="重要人文景观"
        subtitle="文脉"
        accentColor={accent}
      />
      <StaggerGrid className="grid gap-6 md:grid-cols-2">
        {landmarks.map((item, i) => (
          <article
            key={item.id}
            className="card-hover group flex gap-5 rounded-sm border p-6 transition-colors hover:bg-theme-accent-light"
            style={{ borderColor: `${accent}25` }}
          >
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center font-serif text-lg font-bold text-white"
              style={{ backgroundColor: accent }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-serif text-xl font-bold tracking-widest text-theme-ink">
                  {item.name}
                </h3>
                <span
                  className="rounded-full border px-3 py-0.5 text-xs tracking-widest"
                  style={{ borderColor: accent, color: accent }}
                >
                  {item.era}
                </span>
              </div>
              <p className="mt-3 leading-relaxed text-theme-muted">
                {item.description}
              </p>
              <p
                className="mt-3 text-sm tracking-wide"
                style={{ color: accent }}
              >
                {item.significance}
              </p>
            </div>
          </article>
        ))}
      </StaggerGrid>
    </section>
  );
};
