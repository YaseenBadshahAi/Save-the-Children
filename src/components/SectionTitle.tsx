import React from 'react';

interface SectionTitleProps {
  plain: string;
  accent: string;
  as?: 'h1' | 'h2' | 'h3';
  showBar?: boolean;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionTitle({
  plain,
  accent,
  as = 'h2',
  showBar = true,
  align = 'left',
  className = '',
}: SectionTitleProps) {
  const Tag = as;
  const headingClass =
    as === 'h1'
      ? 'hero-title font-display text-[#111111]'
      : as === 'h2'
        ? 'section-title font-display text-[#111111]'
        : 'text-[1.5rem] leading-tight font-bold font-display text-[#111111]';

  return (
    <div className={`${align === 'center' ? 'text-center flex flex-col items-center' : ''} ${className}`}>
      {showBar && (
        <span
          aria-hidden="true"
          className="inline-block w-12 h-1 rounded-full bg-[#E4002B] mb-4"
        />
      )}
      <Tag className={headingClass}>
        {plain}
        {accent ? (
          <>
            {' '}
            <span className="text-[#E4002B]">{accent}</span>
          </>
        ) : null}
      </Tag>
    </div>
  );
}
