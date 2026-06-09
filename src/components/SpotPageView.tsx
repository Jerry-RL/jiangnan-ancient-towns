"use client";

import Link from "next/link";
import type { Town, ScenicSpot } from "@/data/towns";
import { getSpotDetailExtra } from "@/data/spot-details";
import { SafeImage } from "@/components/SafeImage";
import { SectionTitle } from "@/components/SectionTitle";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGrid } from "@/components/motion/StaggerGrid";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { useTimeOfDay } from "@/contexts/ThemeProvider";
import { IMAGES } from "@/lib/images";
import { MEDIA, type TownSlug } from "@/lib/media";
import { getSpotTimeContent } from "@/lib/spot-time-content";
import { RichContent } from "@/components/RichContent";
import type { MergedSpotContent } from "@/lib/cms/merge";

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

type SpotPageViewProps = {
  town: Town;
  spot: ScenicSpot;
  mergedContent: MergedSpotContent;
};

export const SpotPageView = ({ town, spot, mergedContent }: SpotPageViewProps) => {
  const townSlug = town.slug as TownSlug;
  const { timePeriod, timeInfo } = useTimeOfDay();
  const timeContent = getSpotTimeContent(townSlug, spot.id, timePeriod);
  const detail = getSpotDetailExtra(townSlug, spot.id);

  const imageSrc =
    spot.imageRemote ?? spotMedia[spot.tag] ?? spot.image;
  const fallback = spot.image ?? spotFallback[spot.tag] ?? IMAGES.placeholder;

  const relatedSpots = town.spots.filter((s) => s.id !== spot.id);

  return (
    <>
      <section className="relative flex min-h-[55vh] items-end overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={imageSrc}
            fallback={fallback}
            alt={spot.name}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/20"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-12 pt-28">
          <nav
            className="mb-6 flex flex-wrap items-center gap-2 text-xs tracking-widest text-white/70"
            aria-label="面包屑导航"
          >
            <Link href="/" className="hover:text-white">首页</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/${town.slug}`} className="hover:text-white">
              {town.name}
            </Link>
            <span aria-hidden="true">/</span>
            <Link href={`/${town.slug}#spots`} className="hover:text-white">
              游览胜景
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white/90">{spot.name}</span>
          </nav>

          <span className="mb-3 inline-block rounded-full bg-white/10 px-4 py-1 font-serif text-xs tracking-[0.3em] text-white/90 backdrop-blur-sm">
            {timeInfo.icon} {timeInfo.name} · {timeContent.mood}
          </span>
          <span
            className="mb-4 inline-block rounded-sm px-3 py-1 text-xs tracking-widest text-white"
            style={{ backgroundColor: town.accent }}
          >
            {spot.tag}
          </span>
          <h1 className="font-serif text-4xl font-black tracking-[0.2em] text-white md:text-6xl">
            {spot.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed tracking-wide text-white/85">
            {mergedContent.description}
          </p>
        </div>
      </section>

      <section className="border-y border-theme-border bg-theme-stat-bg py-8">
        <StaggerGrid className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 md:grid-cols-4">
          {[
            { label: "年代", value: detail?.era ?? "历代传承" },
            { label: "开放时间", value: detail?.openTime ?? town.openTime },
            { label: "建议游览", value: detail?.visitDuration ?? "30–60 分钟" },
            { label: "当前时段", value: `${timeInfo.icon} ${timeInfo.name}` },
          ].map((item) => (
            <div key={item.label} className="stat-pop text-center">
              <p className="text-xs tracking-[0.3em] text-theme-stat-text/60">
                {item.label}
              </p>
              <p className="mt-2 font-serif text-sm font-bold tracking-widest text-theme-gold md:text-base">
                {item.value}
              </p>
            </div>
          ))}
        </StaggerGrid>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionTitle
          title={timeContent.mood}
          subtitle={timeInfo.name}
          accentColor="var(--cinnabar)"
        />
        <Reveal className="mx-auto max-w-3xl text-center text-lg leading-loose text-theme-muted">
          {timeContent.narrative}
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal direction="left" delay={80}>
            <div className="rounded-sm border border-theme-border bg-theme-accent-light p-6">
              <p className="font-serif text-sm font-bold tracking-widest text-theme-celadon">
                游览建议
              </p>
              <p className="mt-3 leading-relaxed text-theme-muted">
                {timeInfo.icon} {timeContent.visitTip}
              </p>
            </div>
          </Reveal>
          <Reveal direction="right" delay={120}>
            <div className="rounded-sm border border-theme-border bg-theme-accent-light p-6">
              <p className="font-serif text-sm font-bold tracking-widest text-theme-celadon">
                拍摄建议
              </p>
              <p className="mt-3 leading-relaxed text-theme-muted">
                📷 {timeContent.photoTip}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {(mergedContent.richParagraphs.length > 0 ||
        mergedContent.images.length > 0) && (
        <section className="mx-auto max-w-7xl px-6 py-20">
          <SectionTitle
            title="深度阅读"
            subtitle="百科图文"
            accentColor="var(--gold)"
          />
          <Reveal>
            <RichContent
              paragraphs={mergedContent.richParagraphs}
              images={mergedContent.images}
              sourceUrl={mergedContent.sourceUrl}
            />
          </Reveal>
        </section>
      )}

      {detail && (
        <section className="lattice-pattern bg-theme-section-alt py-20">
          <div className="mx-auto max-w-7xl px-6">
            <SectionTitle
              title="人文故事"
              subtitle="文脉"
              accentColor="var(--celadon)"
            />
            <Reveal className="mx-auto max-w-3xl text-center text-lg leading-loose text-theme-muted">
              {detail.story}
            </Reveal>
            {detail.locationHint && (
              <p className="mt-6 text-center text-sm tracking-widest text-theme-muted">
                📍 {detail.locationHint}
              </p>
            )}
            <StaggerGrid className="mt-10 flex flex-wrap justify-center gap-3">
              {detail.highlights.map((h) => (
                <span
                  key={h}
                  className="rounded-full border border-theme-celadon px-5 py-2 font-serif text-sm tracking-widest text-theme-celadon"
                >
                  {h}
                </span>
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}

      {relatedSpots.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-20">
          <SectionTitle
            title="相关胜景"
            subtitle="同镇推荐"
            accentColor="var(--gold)"
          />
          <StaggerGrid className="grid gap-6 md:grid-cols-3">
            {relatedSpots.map((related) => (
              <Link
                key={related.id}
                href={`/${town.slug}/spots/${related.id}`}
                className="card-hover group overflow-hidden rounded-sm border border-theme-border bg-theme-card shadow-sm"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <SafeImage
                    src={
                      related.imageRemote ??
                      spotMedia[related.tag] ??
                      related.image
                    }
                    fallback={
                      related.image ??
                      spotFallback[related.tag] ??
                      IMAGES.placeholder
                    }
                    alt={related.name}
                    fill
                    className="card-img-zoom object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span
                    className="absolute left-3 top-3 rounded-sm px-2 py-0.5 text-[10px] tracking-widest text-white"
                    style={{ backgroundColor: town.accent }}
                  >
                    {related.tag}
                  </span>
                </div>
                <div className="p-5">
                  <h3
                    className="font-serif text-lg font-bold tracking-widest"
                    style={{ color: town.accent }}
                  >
                    {related.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-theme-muted">
                    {related.description}
                  </p>
                  <p
                    className="mt-3 flex items-center gap-2 text-xs tracking-widest"
                    style={{ color: town.accent }}
                  >
                    查看详情
                    <span className="card-arrow" aria-hidden="true">→</span>
                  </p>
                </div>
              </Link>
            ))}
          </StaggerGrid>
        </section>
      )}

      <section className="bg-theme-accent-light py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 sm:flex-row sm:justify-center">
          <AnimatedButton
            href={`/${town.slug}#spots`}
            variant="primary"
            className="bg-theme-cinnabar"
          >
            返回游览胜景
          </AnimatedButton>
          <Link
            href={`/${town.slug}#tickets`}
            className="btn-interactive inline-block rounded-sm border border-theme-cinnabar px-8 py-3 font-serif text-sm tracking-[0.3em] text-theme-cinnabar"
          >
            门票预订
          </Link>
        </div>
      </section>
    </>
  );
};
