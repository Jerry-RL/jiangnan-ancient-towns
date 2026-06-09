"use client";

import type { CheckInSpot } from "@/data/towns";
import { SectionTitle } from "@/components/SectionTitle";
import { SafeImage } from "@/components/SafeImage";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGrid } from "@/components/motion/StaggerGrid";
import { IMAGES } from "@/lib/images";
import { MEDIA } from "@/lib/media";

const imageMap: Record<string, string> = {
  bridge: MEDIA.spots.bridge,
  ancient: MEDIA.spots.ancientHouse,
  night: MEDIA.spots.nightScene,
  museum: MEDIA.spots.museum,
  canal: MEDIA.spots.waterCanal,
};

const fallbackMap: Record<string, string> = {
  bridge: IMAGES.bridge,
  ancient: IMAGES.ancientHouse,
  night: IMAGES.nightScene,
  museum: IMAGES.museum,
  canal: IMAGES.waterCanal,
};

type CheckInSpotsProps = {
  spots: CheckInSpot[];
  accent: string;
};

export const CheckInSpots = ({ spots, accent }: CheckInSpotsProps) => {
  return (
    <section id="checkin" className="bg-theme-section-alt py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title="打卡推荐" subtitle="留影" accentColor={accent} />
        <Reveal className="mx-auto mb-12 max-w-2xl text-center text-sm text-theme-muted">
          精选出片率最高的打卡点位，附带最佳拍摄时段与构图建议。
        </Reveal>
        <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {spots.map((spot) => (
            <article
              key={spot.id}
              className="checkin-card group overflow-hidden rounded-sm bg-theme-card shadow-sm"
            >
              <div className="relative aspect-square overflow-hidden">
                <SafeImage
                  src={imageMap[spot.imageKey] ?? IMAGES.placeholder}
                  fallback={fallbackMap[spot.imageKey] ?? IMAGES.placeholder}
                  alt={spot.name}
                  fill
                  className="card-img-zoom object-cover"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
                <span className="absolute left-3 top-3 rounded-sm bg-black/50 px-2 py-1 text-xs tracking-widest text-white backdrop-blur-sm">
                  {spot.bestTime}
                </span>
              </div>
              <div className="p-4">
                <h3
                  className="font-serif text-base font-bold tracking-widest"
                  style={{ color: accent }}
                >
                  {spot.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-theme-muted">
                  {spot.description}
                </p>
                <p className="mt-2 text-xs tracking-wider text-theme-celadon">
                  📷 {spot.angle}
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {spot.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border px-2 py-0.5 text-[10px] tracking-wider"
                      style={{ borderColor: `${accent}50`, color: accent }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};
