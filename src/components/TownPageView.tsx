"use client";



import type { Town } from "@/data/towns";

import { HeroMedia } from "@/components/HeroMedia";

import { SectionTitle } from "@/components/SectionTitle";

import { ScenicSpotCard } from "@/components/ScenicSpotCard";

import { TourRoutes } from "@/components/TourRoutes";

import { SpecialtyFoods } from "@/components/SpecialtyFoods";

import { CulturalLandmarks } from "@/components/CulturalLandmarks";

import { CheckInSpots } from "@/components/CheckInSpots";

import { Reveal } from "@/components/motion/Reveal";

import { StaggerGrid } from "@/components/motion/StaggerGrid";

import { useTimeOfDay } from "@/contexts/ThemeProvider";

import { IMAGES } from "@/lib/images";

import { getTownMedia, type TownSlug } from "@/lib/media";

import { getTownTimeContent } from "@/lib/time-content";
import { RichContent } from "@/components/RichContent";
import type { CmsImage } from "@/lib/cms/types";

type TownRichProps = {
  richParagraphs: string[];
  images: CmsImage[];
  sourceUrl?: string;
};

type TownPageViewProps = {
  town: Town;
  townRich: TownRichProps;
};



const svgFallback: Record<TownSlug, string> = {

  zhouzhuang: IMAGES.zhouzhuangHero,

  wuzhen: IMAGES.wuzhenHero,

  hexia: IMAGES.hexiaHero,

};



export const TownPageView = ({ town, townRich }: TownPageViewProps) => {

  const { timePeriod, timeInfo } = useTimeOfDay();

  const slug = town.slug as TownSlug;

  const media = getTownMedia(slug, timePeriod);

  const timeContent = getTownTimeContent(slug, timePeriod);

  const imageFallback = svgFallback[slug];



  return (

    <>

      <HeroMedia

        title={town.name}

        subtitle={`${town.subtitle} · ${timeInfo.name}`}

        slogan={timeContent.slogan}

        image={media.image}

        imageFallback={imageFallback}

        video={media.video}

        accent={town.accent}

        ctaHref="#routes"

        ctaLabel={timeContent.ctaLabel}

        ticketNote={timeContent.ticketNote}

      />



      <section className="relative mx-auto max-w-7xl px-6 py-20 ink-wash">

        <div className="grid gap-12 lg:grid-cols-12">

          <div className="lg:col-span-4">

            <p

              className="writing-vertical font-serif text-4xl font-bold tracking-[0.3em] text-theme-ink/10 lg:absolute lg:left-6"

              aria-hidden="true"

            >

              {town.name}

            </p>

            <SectionTitle

              title="古镇概览"

              subtitle={timeInfo.name}

              accentColor={town.accent}

              align="left"

            />

          </div>

          <Reveal direction="right" className="lg:col-span-8">

            <p className="rounded-sm border border-theme-border bg-theme-accent-light p-4 text-sm tracking-widest text-theme-celadon">

              {timeInfo.icon} {timeContent.tip}

            </p>

            <p className="mt-6 text-lg leading-loose text-theme-muted">

              {town.description}

            </p>

            <StaggerGrid className="mt-8 grid gap-4 sm:grid-cols-3">

              {[

                { label: "景区等级", value: town.rating },

                { label: "建镇历史", value: town.established },

                { label: "地理位置", value: town.location },

              ].map((item) => (

                <div

                  key={item.label}

                  className="card-hover rounded-sm border p-4"

                  style={{ borderColor: `${town.accent}30` }}

                >

                  <p

                    className="text-xs tracking-widest"

                    style={{ color: town.accent }}

                  >

                    {item.label}

                  </p>

                  <p className="mt-2 text-sm leading-relaxed text-theme-muted">

                    {item.value}

                  </p>

                </div>

              ))}

            </StaggerGrid>

          </Reveal>

        </div>

      </section>

      {(townRich.richParagraphs.length > 0 || townRich.images.length > 0) && (
        <section className="mx-auto max-w-7xl px-6 py-20">
          <SectionTitle
            title="深度阅读"
            subtitle="百科图文"
            accentColor="var(--gold)"
          />
          <Reveal>
            <RichContent
              paragraphs={townRich.richParagraphs}
              images={townRich.images}
              sourceUrl={townRich.sourceUrl}
            />
          </Reveal>
        </section>
      )}

      <section className="lattice-pattern bg-theme-accent-light py-20">

        <div className="mx-auto max-w-7xl px-6">

          <SectionTitle

            title="千年沿革"

            subtitle="历史"

            accentColor={town.accent}

          />

          <Reveal className="mx-auto max-w-3xl text-center text-lg leading-loose text-theme-muted">

            {town.history}

          </Reveal>

          <StaggerGrid className="mt-12 flex flex-wrap justify-center gap-3">

            {town.culture.map((c) => (

              <span

                key={c}

                className="rounded-full border px-5 py-2 font-serif text-sm tracking-widest"

                style={{ borderColor: town.accent, color: town.accentDark }}

              >

                {c}

              </span>

            ))}

          </StaggerGrid>

        </div>

      </section>



      <CulturalLandmarks landmarks={town.landmarks} accent={town.accent} />



      <TourRoutes

        routes={town.routes}

        accent={town.accent}

        accentLight={town.accentLight}

      />



      <section id="spots" className="mx-auto max-w-7xl px-6 py-20">

        <SectionTitle

          title="游览胜景"

          subtitle={timeInfo.name}

          accentColor={town.accent}

        />

        <div className="space-y-20">

          {town.spots.map((spot, i) => (

            <ScenicSpotCard

              key={spot.id}

              townSlug={town.slug}

              spot={spot}

              accent={town.accent}

              reverse={i % 2 === 1}

            />

          ))}

        </div>

      </section>



      <SpecialtyFoods foods={town.foods} accent={town.accent} />



      <CheckInSpots spots={town.checkIns} accent={town.accent} />



      <section

        id="tickets"

        className="py-20"

        style={{ backgroundColor: town.ink }}

      >

        <div className="mx-auto max-w-7xl px-6">

          <SectionTitle

            title="门票与服务"

            subtitle="预订"

            accentColor={town.accent}

          />

          <Reveal className="mb-4 text-center text-sm tracking-widest text-white/60">

            开放时间：{town.openTime}

          </Reveal>

          <Reveal delay={80} className="mb-10 text-center text-xs tracking-widest text-white/40">

            {timeContent.ticketNote}

          </Reveal>

          <StaggerGrid className="grid gap-6 md:grid-cols-3">

            {town.tickets.map((ticket) => (

              <div

                key={ticket.name}

                className="card-hover rounded-sm border border-theme-gold/30 bg-white/5 p-8 text-center backdrop-blur-sm"

              >

                <h3 className="font-serif text-lg tracking-widest text-white/90">

                  {ticket.name}

                </h3>

                <p

                  className="my-4 font-serif text-4xl font-bold"

                  style={{ color: town.accent }}

                >

                  {ticket.price}

                </p>

                <p className="text-sm text-white/60">{ticket.note}</p>

                <button

                  type="button"

                  className="btn-interactive mt-6 w-full rounded-sm py-2.5 font-serif text-sm tracking-widest text-white"

                  style={{ backgroundColor: town.accent }}

                  aria-label={`预订${ticket.name}`}

                >

                  立即预订

                </button>

              </div>

            ))}

          </StaggerGrid>

        </div>

      </section>



      <section className="mx-auto max-w-7xl px-6 py-20">

        <SectionTitle

          title="交通指南"

          subtitle="出行"

          accentColor={town.accent}

        />

        <StaggerGrid as="ul" className="mx-auto max-w-2xl space-y-4">

          {town.traffic.map((route, i) => (

            <li

              key={route}

              className="card-hover flex items-start gap-4 rounded-sm border p-5"

              style={{ borderColor: `${town.accent}25` }}

            >

              <span

                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-serif text-sm font-bold text-white"

                style={{ backgroundColor: town.accent }}

              >

                {i + 1}

              </span>

              <p className="leading-relaxed text-theme-muted">{route}</p>

            </li>

          ))}

        </StaggerGrid>

      </section>



      <section className="bg-theme-paper py-20">

        <div className="mx-auto max-w-7xl px-6">

          <SectionTitle

            title="节庆活动"

            subtitle="盛事"

            accentColor={town.accent}

          />

          <StaggerGrid className="grid gap-6 md:grid-cols-2">

            {town.events.map((event) => (

              <article

                key={event.name}

                className="card-hover group overflow-hidden rounded-sm bg-theme-card shadow-sm"

              >

                <div

                  className="h-1"

                  style={{ backgroundColor: town.accent }}

                  aria-hidden="true"

                />

                <div className="p-8">

                  <div className="flex items-center justify-between">

                    <h3

                      className="font-serif text-xl font-bold tracking-widest"

                      style={{ color: town.accentDark }}

                    >

                      {event.name}

                    </h3>

                    <span

                      className="text-xs tracking-widest"

                      style={{ color: town.accent }}

                    >

                      {event.period}

                    </span>

                  </div>

                  <p className="mt-4 leading-relaxed text-theme-muted">

                    {event.desc}

                  </p>

                </div>

              </article>

            ))}

          </StaggerGrid>

        </div>

      </section>

    </>

  );

};


