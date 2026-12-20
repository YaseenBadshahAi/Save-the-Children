import React, { useEffect, useRef, useState } from 'react';
import { Users, Home, BookOpen, Plus } from 'lucide-react';
import type { StatItem } from '../data/content';

const iconMap = {
  users: Users,
  home: Home,
  book: BookOpen,
  plus: Plus,
};

function formatNumber(val: number, decimals = 0) {
  if (decimals > 0) return val.toFixed(decimals);
  return Math.round(val).toLocaleString('en-US');
}

export function StatCard({ stat }: { stat: StatItem }) {
  const Icon = iconMap[stat.icon];
  const ref = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayValue(stat.target);
      setStarted(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          const duration = 1100;
          const startTime = performance.now();

          const step = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Smooth easeOutCubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(stat.target * eased);
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplayValue(stat.target);
            }
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [stat.target, started]);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center text-center px-4 py-6 lg:py-7 gap-1.5"
    >
      <div className="w-12 h-12 rounded-full icon-glass-blush flex items-center justify-center mb-2">
        <Icon className="w-5 h-5 text-[#E4002B] relative z-10" strokeWidth={2.2} aria-hidden="true" />
      </div>
      <div className="font-display font-bold text-[28px] sm:text-[30px] leading-tight text-[#111111] tabular-nums">
        {formatNumber(displayValue, stat.decimals)}
        {stat.suffix}
      </div>
      <p className="text-[14px] leading-snug text-[#6B6B6B] max-w-[180px]">
        {stat.label}
      </p>
    </div>
  );
}
