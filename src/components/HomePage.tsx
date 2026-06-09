"use client";

import Link from "next/link";
import { TownCard } from "@/components/TownCard";
import { SectionTitle } from "@/components/SectionTitle";
import { SafeImage } from "@/components/SafeImage";
import { HomeHeroMedia } from "@/components/HeroMedia";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGrid } from "@/components/motion/StaggerGrid";
import { useTimeOfDay } from "@/contexts/ThemeProvider";
import { towns } from "@/data/towns";
import { IMAGES } from "@/lib/images";
import { getHomeMedia, MEDIA } from "@/lib/media";
import { getHomeTimeContent } from "@/lib/time-content";

export const HomePage = () => {
  const { timePeriod, timeInfo } = useTimeOfDay();
  const media = getHomeMedia(timePeriod);
  const about = getHomeTimeContent(timePeriod);

  return (
    <>
      <HomeHeroMedia
        image={media.image}
        imageFallback={IMAGES.homeHero}
        video={media.video}
      />

      <section className="border-y border-theme-border bg-theme-stat-bg py-12">
        <StaggerGrid className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
          {[
            { num: "3", label: "座5A古镇" },
            { num: "2500+", label: "年历史" },
            { num: "4", label: "个时段风貌" },
            { num: timeInfo.icon, label: `当前·${timeInfo.name}` },
          ].map((stat) => (
            <div key={stat.label} className="stat-pop text-center">
              <p className="font-serif text-4xl font-bold text-theme-gold md:text-5xl">
                {stat.num}
              </p>
              <p className="mt-2 text-sm tracking-[0.3em] text-theme-stat-text/60">
                {stat.label}
              </p>
            </div>
          ))}
        </StaggerGrid>
      </section>

      <section id="towns" className="mx-auto max-w-7xl px-6 py-24">
        <SectionTitle
          title="三大古镇"
          subtitle={timeInfo.name}
          accentColor="var(--cinnabar)"
        />
        <Reveal className="mx-auto mb-16 max-w-2xl text-center leading-relaxed text-theme-muted">
          {timeInfo.greeting}——每一座古镇都是一部活的历史。点击进入，感受
          {timeInfo.name}的江南韵味。
        </Reveal>
        <StaggerGrid className="grid gap-8 md:grid-cols-3">
          {towns.map((town, i) => (
            <TownCard key={town.slug} town={town} index={i} />
          ))}
        </StaggerGrid>
      </section>

      <section
        id="about"
        className="lattice-pattern bg-theme-section-alt py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle
            title="水墨江南"
            subtitle={timeInfo.name}
            accentColor="var(--celadon)"
          />
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal direction="left" className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <SafeImage
                src={MEDIA.spots.waterCanal}
                fallback={IMAGES.waterCanal}
                alt="江南水巷"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </Reveal>
            <Reveal direction="right" delay={120}>
              <p className="text-lg leading-loose text-theme-muted">
                江南古镇，是中国水乡文明的瑰宝。舟楫穿梭、石桥横跨、民居临水，构成了独特的人居景观。
              </p>
              <p className="mt-6 leading-loose text-theme-muted">
                {about.aboutDescription}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  timeInfo.name,
                  "粉墙黛瓦",
                  "千年文脉",
                  "自动换肤",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-theme-celadon px-4 py-1.5 font-serif text-sm tracking-widest text-theme-celadon"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionTitle title="启程向导" subtitle="指南" accentColor="var(--gold)" />
        <StaggerGrid className="grid gap-6 md:grid-cols-3">
          {towns.map((town) => (
            <Link
              key={town.slug}
              href={`/${town.slug}`}
              className="card-hover group flex items-center gap-6 rounded-sm border border-theme-border p-6"
            >
              <span
                className="flex h-16 w-16 shrink-0 items-center justify-center font-serif text-2xl font-bold text-white"
                style={{ backgroundColor: town.accent }}
              >
                {town.name[0]}
              </span>
              <div>
                <h3 className="font-serif text-xl font-bold tracking-widest text-theme-ink">
                  {town.name}
                </h3>
                <p className="mt-1 text-sm text-theme-muted">{town.location}</p>
                <p
                  className="mt-2 flex items-center gap-2 text-sm tracking-widest"
                  style={{ color: town.accent }}
                >
                  进入官网
                  <span className="card-arrow" aria-hidden="true">
                    →
                  </span>
                </p>
              </div>
            </Link>
          ))}
        </StaggerGrid>
      </section>
    </>
  );
};
