"use client";

import Link from "next/link";
import type { Town } from "@/data/towns";
import { SafeImage } from "@/components/SafeImage";
import { useTimeOfDay } from "@/contexts/ThemeProvider";
import { getTownMedia, type TownSlug } from "@/lib/media";
import { getTownTimeContent } from "@/lib/time-content";

const svgFallback: Record<TownSlug, string> = {
  zhouzhuang: "/images/zhouzhuang-hero.svg",
  wuzhen: "/images/wuzhen-hero.svg",
  hexia: "/images/hexia-hero.svg",
};

type TownCardProps = {
  town: Town;
  index: number;
};

export const TownCard = ({ town, index }: TownCardProps) => {
  const { timePeriod } = useTimeOfDay();
  const slug = town.slug as TownSlug;
  const media = getTownMedia(slug, timePeriod);
  const timeContent = getTownTimeContent(slug, timePeriod);

  return (
    <Link
      href={`/${town.slug}`}
      className="card-hover group relative block overflow-hidden rounded-sm bg-theme-card shadow-sm"
      aria-label={`前往${town.name}景区官网`}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <SafeImage
          src={media.image}
          fallback={svgFallback[slug]}
          alt={`${town.name}水乡风光`}
          fill
          className="card-img-zoom object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
          priority={index < 2}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
          aria-hidden="true"
        />
        <span
          className="absolute right-4 top-4 seal-badge text-xs text-theme-gold"
          style={{ borderColor: "var(--gold)", color: "var(--gold)" }}
        >
          5A
        </span>
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <p
            className="writing-vertical absolute right-6 top-1/2 -translate-y-1/2 font-serif text-sm tracking-[0.5em] text-white/60"
            aria-hidden="true"
          >
            {town.subtitle}
          </p>
          <h3 className="font-serif text-3xl font-bold tracking-widest text-white">
            {town.name}
          </h3>
          <p className="mt-2 text-sm text-white/80">{timeContent.slogan}</p>
        </div>
      </div>

      <div className="border-t-2 p-5" style={{ borderColor: town.accent }}>
        <div className="flex flex-wrap gap-2">
          {town.highlights.slice(0, 3).map((h) => (
            <span
              key={h}
              className="rounded-sm px-2 py-0.5 text-xs tracking-wider"
              style={{ backgroundColor: town.accentLight, color: town.accentDark }}
            >
              {h}
            </span>
          ))}
        </div>
        <p
          className="mt-4 flex items-center gap-2 text-sm font-medium tracking-widest transition-colors group-hover:opacity-80"
          style={{ color: town.accent }}
        >
          {timeContent.ctaLabel}
          <span className="card-arrow" aria-hidden="true">
            →
          </span>
        </p>
      </div>
    </Link>
  );
};
