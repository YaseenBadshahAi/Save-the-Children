import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CTA_BANNER } from '../data/content';
import { HandDrawnHeart, SunsetChildrenSilhouette } from './IconsAndArt';
import { Button } from './Button';

export function CTABanner() {
  return (
    <section className="w-full">
      <div className="relative overflow-hidden bg-gradient-to-r from-[#E4002B] to-[#B30022] md:rounded-b-[28px]">
        {/* Sunset children silhouettes on right blended smoothly into red */}
        <div className="hidden sm:block absolute inset-y-0 right-0 w-[62%] md:w-[52%] pointer-events-none">
          <SunsetChildrenSilhouette className="w-full h-full opacity-95" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#E4002B] via-[#C90026]/55 to-transparent"
          />
        </div>

        <div className="container-stc relative z-10 py-14 md:py-16 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8 max-w-3xl">
            <HandDrawnHeart
              color="#FFFFFF"
              className="w-14 h-14 md:w-16 md:h-16 shrink-0 -rotate-12 opacity-95"
            />
            <div className="flex-1">
              <h2 className="font-display font-bold text-[26px] sm:text-[32px] leading-[1.18] text-white text-balance">
                {CTA_BANNER.headline}
              </h2>
              <p className="mt-2.5 text-[16px] sm:text-[17px] text-white/90">
                {CTA_BANNER.subtext}
              </p>
              <div className="mt-6">
                <Button variant="white" to={CTA_BANNER.buttonTo}>
                  <span>{CTA_BANNER.buttonLabel}</span>
                  <ArrowRight className="w-4 h-4 text-[#E4002B]" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
