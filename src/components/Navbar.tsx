import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  X,
  ArrowRight,
  Home,
  HeartHandshake,
  HandHeart,
  Users,
  Newspaper,
  FileText,
  Mail,
} from 'lucide-react';
import { NAV_ITEMS, PROGRAMS, STORIES, RESOURCE_GROUPS, SITE_INFO } from '../data/content';
import { BrandLogoMark } from './IconsAndArt';

const NAV_ICON_MAP: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Home,
  'About Us': HeartHandshake,
  'Our Work': HandHeart,
  'Get Involved': Users,
  'News and Stories': Newspaper,
  Resources: FileText,
  Contact: Mail,
};

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setHoveredItem(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (mobileOpen || searchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen, searchOpen]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
        setOpenDropdown(null);
        setHoveredItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  const handleItemEnter = (label: string, hasChildren: boolean) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setHoveredItem(label);
    if (hasChildren) {
      setOpenDropdown(label);
    } else {
      setOpenDropdown(null);
    }
  };

  const handleItemLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setHoveredItem(null);
      setOpenDropdown(null);
    }, 150);
  };

  const isNavActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { title: string; subtitle: string; to: string; type: string }[] = [];

    PROGRAMS.forEach((p) => {
      if (p.title.toLowerCase().includes(q) || p.shortDesc.toLowerCase().includes(q)) {
        results.push({ title: p.title, subtitle: p.shortDesc, to: p.route, type: 'Program' });
      }
    });

    STORIES.forEach((s) => {
      if (
        s.title.toLowerCase().includes(q) ||
        s.excerpt.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      ) {
        results.push({
          title: s.title,
          subtitle: s.excerpt,
          to: `/news/${s.slug}`,
          type: s.category,
        });
      }
    });

    RESOURCE_GROUPS.forEach((g) => {
      g.items.forEach((item) => {
        if (item.title.toLowerCase().includes(q) || g.title.toLowerCase().includes(q)) {
          results.push({
            title: item.title,
            subtitle: `${g.title} · ${item.size}`,
            to: `/resources#${g.id}`,
            type: 'Resource',
          });
        }
      });
    });

    const staticPages = [
      { title: 'About Us', subtitle: 'Our story, mission, vision, values, and leadership team', to: '/about', type: 'Page' },
      { title: 'Get Involved', subtitle: 'Volunteer, partner, fundraise, or explore careers', to: '/get-involved', type: 'Page' },
      { title: 'Donate Now', subtitle: 'Support education, health, protection, and relief', to: '/donate', type: 'Action' },
      { title: 'Contact Us', subtitle: 'Head office, regional hubs, and message form', to: '/contact', type: 'Page' },
      { title: 'Child Safeguarding Policy', subtitle: 'Zero-tolerance commitment and reporting helpline', to: '/child-safeguarding-policy', type: 'Policy' },
    ];

    staticPages.forEach((pg) => {
      if (pg.title.toLowerCase().includes(q) || pg.subtitle.toLowerCase().includes(q)) {
        results.push(pg);
      }
    });

    return results.slice(0, 8);
  }, [searchQuery]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 h-[84px] w-full transition-all duration-300 bg-gradient-to-r from-[#E4002B] to-[#B30022] shadow-[0_8px_32px_rgba(228,0,43,0.28)] ${
          scrolled
            ? 'lg:bg-none lg:bg-white/55 lg:backdrop-blur-2xl lg:border-b lg:border-[#E4002B]/12 lg:shadow-[0_8px_32px_rgba(228,0,43,0.08)]'
            : 'lg:bg-none lg:bg-white/35 lg:backdrop-blur-xl lg:border-b lg:border-white/50 lg:shadow-none'
        }`}
      >
        <div className="container-stc h-full flex items-center justify-between gap-3">
          {/* Left: Glassy Home-style brand pill housing the uploaded Save the Children logo */}
          <div className="p-1.5 rounded-full bg-gradient-to-b from-white/88 to-[#FDECEE]/72 backdrop-blur-xl border border-[#E4002B]/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_8px_24px_rgba(228,0,43,0.1)] shrink-0">
            <Link
              to="/"
              className="group flex items-center gap-2.5 h-[42px] pl-1.5 pr-4 rounded-full whitespace-nowrap bg-white/95 text-[#111111] border border-[#E4002B]/10 shadow-[0_4px_14px_rgba(228,0,43,0.1),inset_0_1px_1px_rgba(255,255,255,1)] hover:border-[#E4002B]/30 hover:text-[#E4002B] hover:shadow-[0_6px_18px_rgba(228,0,43,0.18)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-[#FF3B4F]"
              aria-label={`${SITE_INFO.name} Home`}
            >
              <span className="inline-flex items-center justify-center w-[32px] h-[32px] rounded-full shrink-0 bg-gradient-to-b from-white to-[#FDECEE] border border-[#E4002B]/18 shadow-[0_2px_6px_rgba(228,0,43,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)] transition-transform duration-300 group-hover:scale-105">
                <BrandLogoMark size={24} variant="bare" />
              </span>
              <span className="font-display font-bold text-[16px] xl:text-[18px] tracking-[-0.02em] whitespace-nowrap">
                {SITE_INFO.name}
              </span>
            </Link>
          </div>

          {/* Center: Glassy White + Red Expanding Icon Dock (matches reference video motion) */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-gradient-to-b from-white/85 to-[#FDECEE]/75 backdrop-blur-xl border border-[#E4002B]/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_8px_28px_rgba(228,0,43,0.1)]"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = NAV_ICON_MAP[item.label] ?? Home;
              const active = isNavActive(item.to);
              const hasChildren = Boolean(item.children?.length);
              const isHovered = hoveredItem === item.label;
              const isOpen = openDropdown === item.label;
              const expanded = active || isHovered || isOpen;

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => handleItemEnter(item.label, hasChildren)}
                  onMouseLeave={handleItemLeave}
                >
                  <button
                    type="button"
                    aria-label={item.label}
                    aria-expanded={hasChildren ? isOpen : undefined}
                    aria-haspopup={hasChildren ? 'true' : undefined}
                    onClick={() => navigate(item.to)}
                    onFocus={() => handleItemEnter(item.label, hasChildren)}
                    onBlur={(e) => {
                      const nextTarget = e.relatedTarget as Node | null;
                      if (!e.currentTarget.parentElement?.contains(nextTarget)) {
                        handleItemLeave();
                      }
                    }}
                    className={`relative flex items-center justify-center rounded-full h-[42px] px-3 cursor-pointer whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      active
                        ? 'bg-gradient-to-r from-[#E4002B] to-[#C80025] text-white shadow-[0_6px_18px_rgba(228,0,43,0.35),inset_0_1px_0_rgba(255,255,255,0.3)]'
                        : isHovered || isOpen
                          ? 'bg-white/95 text-[#E4002B] shadow-[0_4px_14px_rgba(228,0,43,0.14),inset_0_0_0_1px_rgba(228,0,43,0.18)]'
                          : 'text-[#555555] hover:text-[#E4002B]'
                    }`}
                  >
                    <Icon
                      className={`w-[18px] h-[18px] shrink-0 transition-transform duration-200 ${
                        expanded ? 'scale-105' : ''
                      }`}
                      strokeWidth={active ? 2.3 : 2}
                    />

                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.span
                          key={`${item.label}-label`}
                          initial={{ width: 0, opacity: 0, marginLeft: 0 }}
                          animate={{ width: 'auto', opacity: 1, marginLeft: 7 }}
                          exit={{ width: 0, opacity: 0, marginLeft: 0 }}
                          transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden flex items-center gap-1 font-display font-semibold text-[13.5px] leading-none pr-0.5"
                        >
                          <span className="whitespace-nowrap">{item.label}</span>
                          {hasChildren && (
                            <ChevronDown
                              className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          )}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>

                  {/* Glassy dropdown menu */}
                  <AnimatePresence>
                    {hasChildren && isOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-64 z-50"
                      >
                        <div className="bg-white/90 backdrop-blur-xl rounded-[18px] shadow-[0_16px_40px_rgba(228,0,43,0.14)] border border-[#E4002B]/15 py-2 overflow-hidden">
                          {item.children?.map((child) => (
                            <Link
                              key={child.label}
                              role="menuitem"
                              to={child.to}
                              className="block px-4 py-2.5 transition-colors hover:bg-[#FDECEE]/85 group"
                            >
                              <div className="font-display font-medium text-[14px] text-[#111111] group-hover:text-[#E4002B]">
                                {child.label}
                              </div>
                              {child.description && (
                                <div className="text-[12.5px] text-[#6B6B6B] mt-0.5 leading-snug">
                                  {child.description}
                                </div>
                              )}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Right: Unified glassy white-red Search + Donate Now capsule */}
          <div className="hidden lg:flex items-center gap-1.5 p-1.5 rounded-full bg-gradient-to-b from-white/88 to-[#FDECEE]/72 backdrop-blur-xl border border-[#E4002B]/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_8px_24px_rgba(228,0,43,0.1)] shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search website"
              className="w-[42px] h-[42px] rounded-full bg-white/80 hover:bg-white border border-transparent hover:border-[#E4002B]/20 flex items-center justify-center text-[#333333] hover:text-[#E4002B] transition-all shadow-[0_2px_8px_rgba(228,0,43,0.06)] shrink-0"
            >
              <Search className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E4002B] to-[#C80025] text-white font-display font-semibold text-[13.5px] xl:text-[14.5px] px-5 h-[42px] whitespace-nowrap shrink-0 transition-all duration-200 hover:brightness-105 shadow-[0_6px_18px_rgba(228,0,43,0.34),inset_0_1px_0_rgba(255,255,255,0.32)]"
            >
              <span>Donate Now</span>
              <Heart className="w-4 h-4 fill-white text-white heart-pulse-6s" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile right controls (<1024px) inside matching glassy capsule */}
          <div className="flex lg:hidden items-center gap-1 p-1 rounded-full bg-gradient-to-b from-white/88 to-[#FDECEE]/72 backdrop-blur-xl border border-[#E4002B]/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_8px_24px_rgba(228,0,43,0.1)]">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search website"
              className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center text-[#111111] hover:text-[#E4002B] transition-colors"
            >
              <Search className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="w-10 h-10 rounded-full bg-gradient-to-r from-[#E4002B] to-[#C80025] flex items-center justify-center text-white shadow-[0_4px_12px_rgba(228,0,43,0.28)]"
            >
              <Menu className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-in glassy drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="absolute right-0 top-0 bottom-0 w-full max-w-[360px] bg-white/95 backdrop-blur-xl flex flex-col shadow-2xl"
          >
            <div className="h-[76px] px-5 flex items-center justify-between border-b border-[#E4002B]/10">
              <Link to="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
                <BrandLogoMark size={36} />
                <span className="font-display font-bold text-[19px] text-[#111111]">
                  {SITE_INFO.name}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="w-11 h-11 rounded-full flex items-center justify-center text-[#111111] hover:bg-[#FDECEE]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = NAV_ICON_MAP[item.label] ?? Home;
                const hasChildren = Boolean(item.children?.length);
                const expanded = mobileAccordion === item.label;
                const active = isNavActive(item.to);

                if (!hasChildren) {
                  return (
                    <Link
                      key={item.label}
                      to={item.to}
                      className={`flex items-center gap-3 min-h-[48px] px-4 rounded-full font-display font-medium text-[15.5px] transition-colors ${
                        active
                          ? 'bg-gradient-to-r from-[#E4002B] to-[#C80025] text-white shadow-[0_6px_16px_rgba(228,0,43,0.28)]'
                          : 'text-[#111111] hover:bg-[#FDECEE] hover:text-[#E4002B]'
                      }`}
                    >
                      <Icon className="w-[18px] h-[18px] shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                }

                return (
                  <div key={item.label} className="rounded-[18px] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setMobileAccordion(expanded ? null : item.label)}
                      aria-expanded={expanded}
                      className={`w-full flex items-center justify-between min-h-[48px] px-4 font-display font-medium text-[15.5px] rounded-full transition-colors ${
                        active
                          ? 'bg-[#FDECEE] text-[#E4002B]'
                          : 'text-[#111111] hover:bg-[#FDECEE]/60'
                      }`}
                    >
                      <span className="inline-flex items-center gap-3">
                        <Icon className="w-[18px] h-[18px] shrink-0" />
                        <span>{item.label}</span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-200 ${
                          expanded ? 'rotate-180 text-[#E4002B]' : 'text-[#6B6B6B]'
                        }`}
                      />
                    </button>
                    {expanded && (
                      <div className="pl-11 pr-2 py-1.5 space-y-0.5">
                        <Link
                          to={item.to}
                          className="flex items-center min-h-[42px] px-3 rounded-[10px] text-[14.5px] font-medium text-[#E4002B] hover:bg-[#FDECEE]"
                        >
                          View all {item.label}
                        </Link>
                        {item.children?.map((child) => (
                          <Link
                            key={child.label}
                            to={child.to}
                            className="flex items-center min-h-[42px] px-3 rounded-[10px] text-[14.5px] text-[#333333] hover:bg-[#FDECEE] hover:text-[#E4002B]"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="p-4 border-t border-[#E4002B]/10 bg-white/80">
              <Link
                to="/donate"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E4002B] to-[#C80025] text-white font-display font-semibold text-[16px] py-3.5 min-h-[50px] hover:brightness-105 transition-all shadow-[0_8px_20px_rgba(228,0,43,0.3)]"
              >
                <span>Donate Now</span>
                <Heart className="w-4 h-4 fill-white text-white" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[70] bg-black/45 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search Save the Children"
            className="w-full max-w-2xl bg-white/95 backdrop-blur-xl rounded-[22px] shadow-2xl border border-[#E4002B]/15 overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E8E8E8]">
              <Search className="w-5 h-5 text-[#E4002B] shrink-0" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search programs, stories, reports, or pages..."
                className="flex-1 text-[16px] text-[#111111] placeholder:text-[#6B6B6B] bg-transparent focus:outline-none min-h-[40px]"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="w-10 h-10 rounded-full hover:bg-[#FDECEE] flex items-center justify-center text-[#111111]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4">
              {!searchQuery.trim() ? (
                <div className="p-3">
                  <p className="text-[13px] font-display font-medium text-[#6B6B6B] mb-3">
                    Popular searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Education', 'Amina', 'Emergency', 'Safeguarding', 'Annual Report', 'Volunteer'].map(
                      (term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setSearchQuery(term)}
                          className="px-4 py-2 rounded-full bg-[#FDECEE]/70 text-[14px] text-[#111111] hover:bg-[#E4002B] hover:text-white transition-colors"
                        >
                          {term}
                        </button>
                      )
                    )}
                  </div>
                </div>
              ) : searchResults.length === 0 ? (
                <div className="py-10 text-center text-[#6B6B6B]">
                  No results found for “<span className="text-[#111111] font-medium">{searchQuery}</span>”.
                </div>
              ) : (
                <ul className="divide-y divide-[#E8E8E8]">
                  {searchResults.map((res) => (
                    <li key={`${res.type}-${res.to}-${res.title}`}>
                      <Link
                        to={res.to}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between gap-4 px-3 py-3.5 rounded-[12px] hover:bg-[#FDECEE] transition-colors group"
                      >
                        <div>
                          <div className="text-[12px] text-[#6B6B6B] font-medium mb-0.5">
                            {res.type}
                          </div>
                          <div className="font-display font-semibold text-[15px] text-[#111111] group-hover:text-[#E4002B]">
                            {res.title}
                          </div>
                          <div className="text-[13.5px] text-[#6B6B6B] line-clamp-1">
                            {res.subtitle}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#E4002B] shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
