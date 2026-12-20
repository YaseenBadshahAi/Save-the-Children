import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SectionTitle } from './SectionTitle';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageBannerProps {
  plainTitle: string;
  accentTitle: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageBanner({ plainTitle, accentTitle, description, breadcrumbs }: PageBannerProps) {
  return (
    <section className="bg-[#FDECEE] py-12 md:py-16">
      <div className="container-stc">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-[14px] text-[#6B6B6B]">
            <li>
              <Link to="/" className="hover:text-[#E4002B] transition-colors">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-[#6B6B6B]/70" aria-hidden="true" />
                {crumb.to && idx < breadcrumbs.length - 1 ? (
                  <Link to={crumb.to} className="hover:text-[#E4002B] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#111111] font-medium" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <SectionTitle plain={plainTitle} accent={accentTitle} as="h1" />

        {description && (
          <p className="mt-4 max-w-2xl text-[17px] leading-[1.65] text-[#333333]">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
