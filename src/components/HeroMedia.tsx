"use client";

import { useState } from "react";
import { SafeImage } from "@/components/SafeImage";
import { useClientMounted } from "@/hooks/useClientMounted";

import { AnimatedButton } from "@/components/motion/AnimatedButton";

import { HeroContent } from "@/components/motion/HeroContent";

import { useTimeOfDay } from "@/contexts/ThemeProvider";

import { getHomeTimeContent } from "@/lib/time-content";



type HeroMediaProps = {

  title: string;

  subtitle: string;

  slogan: string;

  image: string;

  imageFallback: string;

  video?: string;

  accent: string;

  ctaHref?: string;

  ctaLabel?: string;

  ticketNote?: string;

};



export const HeroMedia = ({

  title,

  subtitle,

  slogan,

  image,

  imageFallback,

  video,

  accent,

  ctaHref = "#spots",

  ctaLabel = "游览胜景",

  ticketNote,

}: HeroMediaProps) => {

  const { timeInfo, timePeriod } = useTimeOfDay();
  const mounted = useClientMounted();
  const [videoFailed, setVideoFailed] = useState(false);

  const showVideo = mounted && video && !videoFailed;



  return (

    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden">

      <div className="absolute inset-0 overflow-hidden">

        {showVideo ? (

          <video

            className="hero-media-zoom absolute inset-0 h-full w-full object-cover"

            autoPlay

            muted

            loop

            playsInline

            poster={imageFallback}

            onError={() => setVideoFailed(true)}

            aria-label={`${title}全景视频`}

          >

            <source src={video} type="video/mp4" />

          </video>

        ) : (

          <div className="hero-media-zoom absolute inset-0">

            <SafeImage

              src={image}

              fallback={imageFallback}

              alt={`${title}全景`}

              fill

              className="object-cover"

              priority

              sizes="100vw"

            />

          </div>

        )}

      </div>



      <div

        className="hero-time-overlay absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-theme-paper"

        aria-hidden="true"

      />



      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 text-center">

        <HeroContent

          animateKey={`${title}-${timePeriod}`}

          className="flex flex-col items-center"

        >

          <span className="mb-3 inline-block rounded-full bg-white/10 px-4 py-1 font-serif text-xs tracking-[0.3em] text-white/90 backdrop-blur-sm">

            {timeInfo.icon} {timeInfo.name} · {timeInfo.greeting}

          </span>



          <span

            className="mb-6 mt-4 inline-block seal-badge text-sm"

            style={{ color: accent, borderColor: accent }}

          >

            国家5A级旅游景区

          </span>



          <p className="mb-4 font-serif text-sm tracking-[0.5em] text-white/80">

            {subtitle}

          </p>



          <h1 className="font-serif text-5xl font-black tracking-[0.2em] text-white md:text-7xl lg:text-8xl">

            {title}

          </h1>



          <p className="mx-auto mt-6 max-w-xl font-serif text-lg tracking-widest text-white/90 md:text-xl">

            {slogan}

          </p>



          {ticketNote && (

            <p className="mt-4 text-sm tracking-widest text-white/60">

              {ticketNote}

            </p>

          )}



          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <AnimatedButton

              href={ctaHref}

              variant="primary"

              style={{ backgroundColor: accent }}

            >

              {ctaLabel}

            </AnimatedButton>

            <AnimatedButton href="#tickets" variant="outline">

              门票预订

            </AnimatedButton>

          </div>

        </HeroContent>

      </div>



      <div

        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float text-white/50"

        aria-hidden="true"

      >

        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">

          <path

            d="M12 5v14M5 12l7 7 7-7"

            stroke="currentColor"

            strokeWidth="1.5"

            strokeLinecap="round"

            strokeLinejoin="round"

          />

        </svg>

      </div>

    </section>

  );

};



/** 首页专用 Hero */

export const HomeHeroMedia = ({

  image,

  imageFallback,

  video,

}: {

  image: string;

  imageFallback: string;

  video?: string;

}) => {

  const { timePeriod, timeInfo } = useTimeOfDay();
  const mounted = useClientMounted();
  const [videoFailed, setVideoFailed] = useState(false);

  const showVideo = mounted && video && !videoFailed;



  const content = getHomeTimeContent(timePeriod);



  return (

    <section className="relative flex min-h-[90vh] items-center overflow-hidden">

      <div className="absolute inset-0 overflow-hidden">

        {showVideo ? (

          <video

            className="hero-media-zoom absolute inset-0 h-full w-full object-cover"

            autoPlay

            muted

            loop

            playsInline

            poster={imageFallback}

            onError={() => setVideoFailed(true)}

            aria-label="江南水乡全景视频"

          >

            <source src={video} type="video/mp4" />

          </video>

        ) : (

          <div className="hero-media-zoom absolute inset-0">

            <SafeImage

              src={image}

              fallback={imageFallback}

              alt="江南水乡全景"

              fill

              className="object-cover"

              priority

              sizes="100vw"

            />

          </div>

        )}

      </div>



      <div

        className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/35 to-transparent"

        aria-hidden="true"

      />



      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24">

        <HeroContent animateKey={timePeriod} className="max-w-2xl">

          <span className="mb-3 inline-block rounded-full bg-white/10 px-4 py-1 font-serif text-xs tracking-[0.3em] text-white/90 backdrop-blur-sm">

            {timeInfo.icon} {timeInfo.name} · {timeInfo.greeting}

          </span>

          <span className="mb-6 mt-4 inline-block seal-badge text-sm text-theme-gold">

            国家5A级旅游景区

          </span>

          <p className="mb-4 font-serif text-sm tracking-[0.6em] text-white/70">

            {content.tagline}

          </p>

          <h1 className="font-serif text-5xl font-black leading-tight tracking-[0.15em] text-white md:text-7xl">

            三大古镇

            <br />

            <span className="text-theme-gold">{content.headlineAccent}</span>

          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed tracking-wide text-white/85">

            {content.description}

          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <AnimatedButton href="#towns" variant="primary" className="bg-theme-cinnabar">

              {content.exploreCta}

            </AnimatedButton>

            <AnimatedButton href="#about" variant="outline">

              {content.aboutCta}

            </AnimatedButton>

          </div>

        </HeroContent>



        <p

          className="writing-vertical absolute right-8 top-1/2 hidden -translate-y-1/2 font-serif text-sm tracking-[0.8em] text-white/30 lg:block"

          aria-hidden="true"

        >

          {content.verticalText}

        </p>

      </div>

    </section>

  );

};


