"use client";

import Link from "next/link";
import type { ScenicSpot } from "@/data/towns";
import { SafeImage } from "@/components/SafeImage";
import { Reveal } from "@/components/motion/Reveal";
import { IMAGES } from "@/lib/images";
import { MEDIA } from "@/lib/media";

const spotFallback: Record<string, string> = {
  地标: IMAGES.bridge,
  古宅: IMAGES.ancientHouse,
  夜景: IMAGES.nightScene,
  夜游: IMAGES.nightScene,
  艺术: IMAGES.museum,
  非遗: IMAGES.waterCanal,
  文脉: IMAGES.ancientHouse,
  人文: IMAGES.ancientHouse,
  古建: IMAGES.ancientHouse,
  美食: IMAGES.waterCanal,
  博物馆: IMAGES.museum,
};

const spotMedia: Record<string, string> = {
  地标: MEDIA.spots.bridge,
  古宅: MEDIA.spots.ancientHouse,
  夜景: MEDIA.spots.nightScene,
  夜游: MEDIA.spots.nightScene,
  艺术: MEDIA.spots.museum,
  非遗: MEDIA.spots.waterCanal,
  文脉: MEDIA.spots.ancientHouse,
  人文: MEDIA.spots.ancientHouse,
  古建: MEDIA.spots.ancientHouse,
  美食: MEDIA.spots.waterCanal,
  博物馆: MEDIA.spots.museum,
};

type ScenicSpotCardProps = {
  townSlug: string;
  spot: ScenicSpot;
  accent: string;
  reverse?: boolean;
};

export const ScenicSpotCard = ({
  townSlug,
  spot,
  accent,
  reverse = false,
}: ScenicSpotCardProps) => {
  const imageSrc = spot.imageRemote ?? spotMedia[spot.tag] ?? spot.image;
  const fallback = spot.image ?? spotFallback[spot.tag] ?? IMAGES.placeholder;
  const detailHref = `/${townSlug}/spots/${spot.id}`;

  return (
    <Reveal
      direction={reverse ? "right" : "left"}
      className={`group flex flex-col gap-8 md:flex-row md:items-center ${
        reverse ? "md:flex-row-reverse" : ""
      }`}
    >
      <Link
        href={detailHref}
        className="card-hover relative aspect-[4/3] flex-1 overflow-hidden rounded-sm"
        aria-label={`查看${spot.name}详细介绍`}
      >
        <SafeImage
          src={imageSrc}
          fallback={fallback}
          alt={spot.name}
          fill
          className="card-img-zoom object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <span
          className="absolute left-4 top-4 rounded-sm px-3 py-1 text-xs tracking-widest text-white"
          style={{ backgroundColor: accent }}
        >
          {spot.tag}
        </span>
      </Link>

      <div className="flex-1">
        <Link href={detailHref}>
          <h3
            className="font-serif text-2xl font-bold tracking-widest transition-opacity hover:opacity-80 md:text-3xl"
            style={{ color: accent }}
          >
            {spot.name}
          </h3>
        </Link>
        <div className="scroll-divider my-4" />
        <p className="leading-relaxed text-theme-muted">{spot.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <span
            className="inline-block rounded-sm bg-theme-accent-light px-4 py-2 text-xs tracking-widest text-theme-celadon"
          >
            推荐游览 30–60 分钟
          </span>
          <Link
            href={detailHref}
            className="btn-interactive inline-block rounded-sm border px-5 py-2 font-serif text-xs tracking-[0.25em]"
            style={{ borderColor: accent, color: accent }}
          >
            深入了解 →
          </Link>
        </div>
      </div>
    </Reveal>
  );
};
