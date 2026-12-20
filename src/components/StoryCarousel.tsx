import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { STORIES } from '../data/content';
import { SafeImage } from './SafeImage';
import { Button } from './Button';

export function StoryCarousel() {
  // Show 5 stories in the home carousel matching the 5 pagination dots
  const slides = STORIES.slice(0, 5);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const current = slides[index];

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="w-full"
    >
      {/* Header row with title + round outline arrow buttons */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <h3 className="font-display font-bold text-[24px] sm:text-[28px] text-[#111111]">
          Stories of <span className="text-[#E4002B]">Change</span>
        </h3>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous story"
            className="w-11 h-11 rounded-full icon-glass-blush flex items-center justify-center text-[#111111] hover:text-[#E4002B] hover:scale-105 transition-all"
          >
            <ChevronLeft className="w-5 h-5 relative z-10" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next story"
            className="w-11 h-11 rounded-full icon-glass-blush flex items-center justify-center text-[#111111] hover:text-[#E4002B] hover:scale-105 transition-all"
          >
            <ChevronRight className="w-5 h-5 relative z-10" />
          </button>
        </div>
      </div>

      {/* Carousel card */}
      <div className="bg-white rounded-[20px] shadow-card overflow-hidden min-h-[280px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-12 items-stretch"
          >
            <div className="md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[290px] bg-[#F6F7F9] overflow-hidden">
              <SafeImage
                src={current.image}
                alt={current.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
              <Link to={`/news/${current.slug}`} className="group">
                <h4 className="font-display font-bold text-[22px] sm:text-[24px] leading-snug text-[#111111] group-hover:text-[#E4002B] transition-colors">
                  {current.title}
                </h4>
              </Link>
              <p className="mt-3 text-[16px] leading-[1.65] text-[#333333]">
                {current.excerpt}
              </p>
              <div className="mt-6">
                <Button variant="small" to={`/news/${current.slug}`}>
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 5 Pagination dots */}
      <div className="flex items-center justify-center gap-2 mt-5" role="tablist" aria-label="Story slides">
        {slides.map((slide, idx) => {
          const active = idx === index;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Show story ${idx + 1}: ${slide.title}`}
              onClick={() => setIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                active ? 'w-7 bg-[#E4002B]' : 'w-2.5 bg-[#111111]/20 hover:bg-[#E4002B]/50'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
