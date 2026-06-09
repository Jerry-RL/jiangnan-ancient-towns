"use client";

import type { SpecialtyFood } from "@/data/towns";
import { SectionTitle } from "@/components/SectionTitle";
import { StaggerGrid } from "@/components/motion/StaggerGrid";

type SpecialtyFoodsProps = {
  foods: SpecialtyFood[];
  accent: string;
};

export const SpecialtyFoods = ({ foods, accent }: SpecialtyFoodsProps) => {
  return (
    <section
      id="foods"
      className="lattice-pattern bg-theme-accent-light py-20"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title="特色美食" subtitle="寻味" accentColor={accent} />
        <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {foods.map((food) => (
            <article
              key={food.id}
              className="card-hover rounded-sm border bg-theme-card p-6 shadow-sm"
              style={{ borderColor: `${accent}20` }}
            >
              <div className="mb-3 flex items-start justify-between gap-2">
                <h3
                  className="font-serif text-lg font-bold tracking-widest"
                  style={{ color: accent }}
                >
                  {food.name}
                </h3>
                <span
                  className="shrink-0 rounded-sm px-2 py-0.5 text-xs tracking-wider text-white"
                  style={{ backgroundColor: accent }}
                >
                  {food.tag}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-theme-muted">
                {food.description}
              </p>
              <div className="scroll-divider my-4" />
              <p className="text-xs tracking-widest text-theme-muted">
                📍 {food.where}
              </p>
              <p
                className="mt-2 font-serif text-sm font-bold"
                style={{ color: accent }}
              >
                {food.price}
              </p>
            </article>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};
