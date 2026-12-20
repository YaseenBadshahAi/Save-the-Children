import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Users } from 'lucide-react';
import {
  HOME_HERO,
  HOME_STATS,
  IMAGES,
  PROGRAMS,
  WHY_IT_MATTERS,
} from '../data/content';
import { SEO } from '../components/SEO';
import { Button } from '../components/Button';
import { SectionTitle } from '../components/SectionTitle';
import { StatCard } from '../components/StatCard';
import { ProgramCard } from '../components/ProgramCard';
import { StoryCarousel } from '../components/StoryCarousel';
import { CTABanner } from '../components/CTABanner';
import { HandDrawnHeart, WorldMapBackdrop } from '../components/IconsAndArt';
import { SafeImage } from '../components/SafeImage';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
};

export function HomePage() {
  return (
    <>
      <SEO
        title="Save the Children | Giving Every Child a Healthy Start, Education and Protection"
        description="We work every day so children can survive, learn and be protected. Join Save the Children and help give every child a future. Donate or volunteer today."
      />

      {/* 6.1 Hero Section */}
      <section className="relative bg-white overflow-hidden">
        {/* Desktop background photo bleeding right edge with soft white left-to-right gradient */}
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          <div className="absolute inset-y-0 right-0 w-[68%] lg:w-[66%] xl:w-[64%]">
            <SafeImage
              src={IMAGES.hero}
              alt={HOME_HERO.imageAlt}
              loading="eager"
              className="w-full h-full object-cover object-[center_28%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-white via-white/75 via-22% to-transparent to-60%"
            />
          </div>
        </div>

        {/* Mobile photo above text */}
        <div className="md:hidden w-full aspect-[16/10] bg-[#F6F7F9] overflow-hidden">
          <SafeImage
            src={IMAGES.hero}
            alt={HOME_HERO.imageAlt}
            loading="eager"
            className="w-full h-full object-cover object-[70%_25%]"
          />
        </div>

        <div className="container-stc relative z-10 md:min-h-[580px] lg:min-h-[640px] flex items-center py-10 md:py-20 pb-20 md:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="w-full md:max-w-[540px] lg:max-w-[580px] text-center md:text-left"
          >
            <div className="relative inline-block">
              <h1 className="hero-title font-display text-[#111111]">
                {HOME_HERO.plainTitle}{' '}
                <span className="text-[#E4002B]">{HOME_HERO.accentTitle}</span>
              </h1>
              {/* Hand-drawn red heart doodle upper right of headline */}
              <HandDrawnHeart
                color="#E4002B"
                className="hidden sm:block absolute -top-7 -right-10 lg:-right-12 w-11 h-11 lg:w-14 lg:h-14 rotate-12 pointer-events-none"
              />
            </div>

            <p className="mt-5 md:mt-6 text-[16.5px] sm:text-[18px] leading-[1.65] text-[#333333] max-w-[510px] mx-auto md:mx-0">
              {HOME_HERO.description}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-3.5">
              <Button variant="primary" to={HOME_HERO.primaryCta.to}>
                <span>{HOME_HERO.primaryCta.label}</span>
                <Heart className="w-4 h-4 fill-white text-white" aria-hidden="true" />
              </Button>
              <Button variant="secondary" to={HOME_HERO.secondaryCta.to}>
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>{HOME_HERO.secondaryCta.label}</span>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6.2 Floating Stats Bar (overlaps hero bottom by ~50px) */}
      <section aria-label="Our annual impact" className="relative z-20 -mt-12 md:-mt-[54px] px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto bg-white rounded-[20px] shadow-stats overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {HOME_STATS.map((stat, idx) => (
              <div
                key={stat.id}
                className={`${
                  idx < 2 ? 'border-b border-[#E8E8E8] lg:border-b-0' : ''
                } ${
                  idx % 2 === 0 ? 'border-r border-[#E8E8E8]' : ''
                } ${
                  idx === 1 ? 'lg:border-r lg:border-[#E8E8E8]' : ''
                }`}
              >
                <StatCard stat={stat} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6.3 What We Do */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-stc">
          <motion.div
            {...fadeUp}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start"
          >
            {/* Left (~25% width = 3 cols on 12-col grid) */}
            <div className="lg:col-span-3 lg:pr-2">
              <SectionTitle plain="What We" accent="Do" />
              <p className="mt-4 text-[16px] leading-[1.65] text-[#333333]">
                From education to emergency response, we work in every way to help children thrive — today and tomorrow.
              </p>
              <div className="mt-6">
                <Button variant="small" to="/about">
                  <span>Learn More About Us</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            {/* Right (~75% width = 9 cols): 4 equal cards in one row */}
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {PROGRAMS.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6.4 Why It Matters + Stories of Change */}
      <section className="px-4 sm:px-6 pb-16 md:pb-24 bg-white">
        <motion.div
          {...fadeUp}
          className="max-w-[1200px] mx-auto bg-[#FDECEE] rounded-[28px] overflow-hidden relative px-6 py-12 sm:px-10 md:py-16 lg:px-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            {/* Left column with faded pink world map backdrop */}
            <div className="lg:col-span-5 relative py-4">
              <WorldMapBackdrop className="absolute -left-6 top-1/2 -translate-y-1/2 w-[120%] max-w-[460px] pointer-events-none select-none opacity-80" />
              <div className="relative z-10">
                <SectionTitle plain={WHY_IT_MATTERS.plainTitle} accent={WHY_IT_MATTERS.accentTitle} />
                <p className="mt-4 text-[16.5px] leading-[1.68] text-[#333333] max-w-md">
                  {WHY_IT_MATTERS.body}
                </p>
                <div className="mt-7">
                  <Button variant="small" to={WHY_IT_MATTERS.ctaTo}>
                    <span>{WHY_IT_MATTERS.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Right column: Stories of Change carousel */}
            <div className="lg:col-span-7">
              <StoryCarousel />
            </div>
          </div>
        </motion.div>
      </section>

      {/* 6.5 Red Call-to-Action Banner */}
      <CTABanner />
    </>
  );
}
