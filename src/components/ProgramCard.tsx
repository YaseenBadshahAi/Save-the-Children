import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, HeartPulse, ShieldCheck, Siren } from 'lucide-react';
import type { ProgramItem } from '../data/content';
import { SafeImage } from './SafeImage';

const iconMap = {
  book: BookOpen,
  heart: HeartPulse,
  shield: ShieldCheck,
  siren: Siren,
};

export function ProgramCard({ program }: { program: ProgramItem }) {
  const Icon = iconMap[program.icon];

  return (
    <Link
      to={program.route}
      className="group flex flex-col bg-white rounded-[20px] shadow-card overflow-hidden transition-all duration-300 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-[#FF3B4F]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F6F7F9]">
        <SafeImage
          src={program.image}
          alt={program.imageAlt}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Centered red circular icon badge overlapping image bottom edge */}
      <div className="relative flex justify-center -mt-7 z-10">
        <span className="w-14 h-14 rounded-full icon-glass-red text-white flex items-center justify-center ring-4 ring-white/95 transition-transform duration-300 group-hover:scale-108">
          <Icon className="w-[22px] h-[22px] relative z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]" strokeWidth={2.2} aria-hidden="true" />
        </span>
      </div>

      <div className="px-5 pt-4 pb-6 text-center flex-1 flex flex-col">
        <h3 className="font-display font-semibold text-[18px] leading-snug text-[#111111] group-hover:text-[#E4002B] transition-colors">
          {program.title}
        </h3>
        <p className="mt-2 text-[14.5px] leading-[1.55] text-[#6B6B6B]">
          {program.shortDesc}
        </p>
      </div>
    </Link>
  );
}
