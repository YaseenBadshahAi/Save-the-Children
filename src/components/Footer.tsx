import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Phone, Mail } from 'lucide-react';
import { FOOTER_COLUMNS, SITE_INFO } from '../data/content';
import { BrandLogoMark } from './IconsAndArt';

interface FooterProps {
  expanded?: boolean;
}

export function Footer({ expanded = true }: FooterProps) {
  return (
    <footer className="bg-[#F6F7F9] text-[#333333]">
      {expanded && (
        <div className="container-stc py-12 md:py-14 border-b border-[#E8E8E8]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="font-display font-semibold text-[16px] text-[#111111] mb-4">
                  {col.title}
                </h4>
                <ul className="space-y-2.5 text-[14.5px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-[#6B6B6B] hover:text-[#E4002B] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* 4th Column: Contact info */}
            <div>
              <h4 className="font-display font-semibold text-[16px] text-[#111111] mb-4">
                Contact
              </h4>
              <ul className="space-y-3 text-[14.5px] text-[#6B6B6B]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E4002B] shrink-0 mt-1" aria-hidden="true" />
                  <span>{SITE_INFO.headOfficeAddress}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#E4002B] shrink-0" aria-hidden="true" />
                  <a href={`tel:${SITE_INFO.officePhone}`} className="hover:text-[#E4002B]">
                    {SITE_INFO.officePhone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#E4002B] shrink-0" aria-hidden="true" />
                  <a href={`mailto:${SITE_INFO.generalEmail}`} className="hover:text-[#E4002B]">
                    {SITE_INFO.generalEmail}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#E8E8E8] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px] text-[#6B6B6B]">
            <span>{SITE_INFO.registrationNumber}</span>
            <span>{SITE_INFO.copyright}</span>
          </div>
        </div>
      )}

      {/* Bottom legal & tagline bar (matches home mockup cleanly) */}
      <div className="bg-white pt-6 pb-24 lg:pb-6">
        <div className="container-stc flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <BrandLogoMark size={32} />
              <span className="font-display font-bold text-[17px] text-[#111111]">
                {SITE_INFO.name}
              </span>
            </Link>

            <span className="hidden sm:block h-5 w-px bg-[#E8E8E8]" aria-hidden="true" />

            <nav aria-label="Legal links" className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px] text-[#6B6B6B]">
              <Link to="/privacy-policy" className="hover:text-[#E4002B] transition-colors">
                Privacy Policy
              </Link>
              <span aria-hidden="true" className="text-[#E8E8E8]">|</span>
              <Link to="/terms" className="hover:text-[#E4002B] transition-colors">
                Terms of Use
              </Link>
              <span aria-hidden="true" className="text-[#E8E8E8]">|</span>
              <Link to="/child-safeguarding-policy" className="hover:text-[#E4002B] transition-colors">
                Child Safeguarding Policy
              </Link>
            </nav>
          </div>

          <div className="inline-flex items-center gap-2 font-display font-medium text-[12px] tracking-[0.2em] uppercase text-[#111111]">
            <span>{SITE_INFO.tagline}</span>
            <Heart className="w-3.5 h-3.5 fill-[#E4002B] text-[#E4002B] shrink-0" aria-hidden="true" />
          </div>
        </div>
      </div>
    </footer>
  );
}
