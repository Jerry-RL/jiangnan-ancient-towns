"use client";

import type { TourRoute } from "@/data/towns";
import { SectionTitle } from "@/components/SectionTitle";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGrid } from "@/components/motion/StaggerGrid";

type TourRoutesProps = {
  routes: TourRoute[];
  accent: string;
  accentLight: string;
};

export const TourRoutes = ({ routes, accent, accentLight }: TourRoutesProps) => {
  return (
    <section id="routes" className="mx-auto max-w-7xl px-6 py-20">
      <SectionTitle title="推荐游览路径" subtitle="路线" accentColor={accent} />
      <Reveal className="mx-auto mb-12 max-w-2xl text-center text-sm leading-relaxed text-theme-muted">
        根据游客反馈与景区动线规划，以下为热门游览路线，可按时间与兴趣自由选择。
      </Reveal>
      <StaggerGrid className="grid gap-8 lg:grid-cols-3">
        {routes.map((route) => (
          <article
            key={route.id}
            className="card-hover flex flex-col rounded-sm border bg-theme-card shadow-sm"
            style={{ borderColor: `${accent}25` }}
          >
            <div
              className="px-6 py-4"
              style={{ backgroundColor: accentLight }}
            >
              <h3
                className="font-serif text-xl font-bold tracking-widest"
                style={{ color: accent }}
              >
                {route.name}
              </h3>
              <div className="mt-2 flex flex-wrap gap-3 text-xs tracking-wider text-theme-muted">
                <span>⏱ {route.duration}</span>
                <span>📍 {route.distance}</span>
              </div>
              <p className="mt-2 text-xs text-theme-muted">{route.suitable}</p>
            </div>

            <ol className="flex-1 space-y-0 px-6 py-5">
              {route.stops.map((stop, i) => (
                <li key={stop.name} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < route.stops.length - 1 && (
                    <span
                      className="absolute left-[15px] top-8 h-full w-px"
                      style={{ backgroundColor: `${accent}40` }}
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className="route-dot relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-serif text-xs font-bold text-white"
                    style={{ backgroundColor: accent }}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <p className="font-serif font-bold tracking-widest text-theme-ink">
                        {stop.name}
                      </p>
                      <span className="text-xs text-theme-muted">{stop.time}</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-theme-muted">
                      {stop.highlight}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div
              className="border-t px-6 py-4 text-xs leading-relaxed tracking-wide text-theme-muted"
              style={{ borderColor: `${accent}20` }}
            >
              💡 {route.tip}
            </div>
          </article>
        ))}
      </StaggerGrid>
    </section>
  );
};
