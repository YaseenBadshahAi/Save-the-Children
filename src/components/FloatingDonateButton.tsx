import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, HandHeart, Users, Newspaper, Heart } from 'lucide-react';

const DOCK_ITEMS = [
  { label: 'Home', to: '/', Icon: Home },
  { label: 'Our Work', to: '/our-work', Icon: HandHeart },
  { label: 'Involved', to: '/get-involved', Icon: Users },
  { label: 'Stories', to: '/news', Icon: Newspaper },
  { label: 'Donate', to: '/donate', Icon: Heart, isDonate: true },
];

export function FloatingDonateButton() {
  const { pathname } = useLocation();

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <nav
      aria-label="Quick mobile navigation"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 lg:hidden w-[calc(100%-24px)] max-w-[390px]"
    >
      <div className="flex items-center justify-between gap-1 px-2 py-1.5 rounded-full bg-white/80 backdrop-blur-xl border border-[#E4002B]/20 shadow-[0_12px_32px_rgba(228,0,43,0.18),inset_0_1px_1px_rgba(255,255,255,0.9)]">
        {DOCK_ITEMS.map(({ label, to, Icon, isDonate }) => {
          const active = isActive(to);
          const expanded = active || isDonate;

          return (
            <Link
              key={to}
              to={to}
              aria-label={label}
              className={`flex items-center justify-center rounded-full h-[42px] px-3 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap ${
                active
                  ? 'bg-gradient-to-r from-[#E4002B] to-[#C80025] text-white shadow-[0_6px_16px_rgba(228,0,43,0.35)]'
                  : isDonate
                    ? 'bg-[#FDECEE] text-[#E4002B] border border-[#E4002B]/25'
                    : 'text-[#555555] hover:text-[#E4002B]'
              }`}
            >
              <Icon
                className={`w-[18px] h-[18px] shrink-0 ${
                  isDonate && !active ? 'fill-[#E4002B]/20' : isDonate && active ? 'fill-white' : ''
                }`}
                strokeWidth={active ? 2.3 : 2}
                aria-hidden="true"
              />
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.span
                    key={`${label}-m`}
                    initial={{ width: 0, opacity: 0, marginLeft: 0 }}
                    animate={{ width: 'auto', opacity: 1, marginLeft: 6 }}
                    exit={{ width: 0, opacity: 0, marginLeft: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden font-display font-semibold text-[13px] leading-none"
                  >
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
