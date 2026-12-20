import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STORIES } from '../data/content';
import { SEO } from '../components/SEO';
import { PageBanner } from '../components/PageBanner';
import { Button } from '../components/Button';
import { SafeImage } from '../components/SafeImage';

const CATEGORIES = ['All', 'Impact Stories', 'Press Releases', 'Events', 'Blog'] as const;
const PER_PAGE = 3;

export function NewsPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [page, setPage] = useState(1);

  const featured = STORIES.find((s) => s.featured) ?? STORIES[0];

  const filtered = useMemo(() => {
    if (category === 'All') return STORIES;
    return STORIES.filter((s) => s.category === category);
  }, [category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const handleFilter = (cat: (typeof CATEGORIES)[number]) => {
    setCategory(cat);
    setPage(1);
  };

  return (
    <>
      <SEO
        title="News and Stories | Latest Updates from Save the Children"
        description="Read inspiring stories of change, field updates, press releases, events, and blogs from Save the Children."
      />

      <PageBanner
        plainTitle="News and"
        accentTitle="Stories"
        description="Real-world stories of resilience, progress, and hope — plus the latest press releases and upcoming events."
        breadcrumbs={[{ label: 'News and Stories' }]}
      />

      {/* Featured Story */}
      <section className="pt-12 md:pt-16 pb-8 bg-white">
        <div className="container-stc">
          <div className="bg-[#FDECEE] rounded-[24px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-card">
            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto bg-[#F6F7F9]">
              <SafeImage
                src={featured.image}
                alt={featured.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
              <div className="text-[13px] font-medium text-[#6B6B6B] mb-2">
                <span className="text-[#E4002B] font-semibold">Featured Story</span>
                <span aria-hidden="true"> · </span>
                <span>{featured.date}</span>
              </div>
              <h2 className="font-display font-bold text-[26px] sm:text-[32px] leading-tight text-[#111111]">
                {featured.title}
              </h2>
              <p className="mt-3 text-[16.5px] leading-[1.65] text-[#333333]">
                {featured.excerpt}
              </p>
              <div className="mt-6">
                <Button variant="primary" to={`/news/${featured.slug}`}>
                  <span>Read Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter bar + 3-column article grid */}
      <section className="py-10 md:py-16 bg-white">
        <div className="container-stc">
          <div
            role="tablist"
            aria-label="Filter news by category"
            className="flex flex-wrap items-center gap-2 mb-10"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilter(cat)}
                  className={`rounded-full px-5 py-2.5 min-h-[42px] font-display font-medium text-[14px] transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#E4002B] text-white'
                      : 'bg-[#F6F7F9] text-[#111111] hover:bg-[#FDECEE] hover:text-[#E4002B]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {pageItems.map((story) => (
              <article
                key={story.id}
                className="group bg-white rounded-[20px] shadow-card overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1"
              >
                <Link to={`/news/${story.slug}`} className="aspect-[4/3] bg-[#F6F7F9] overflow-hidden block">
                  <SafeImage
                    src={story.image}
                    alt={story.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-[13px] text-[#6B6B6B] mb-2">
                    <span className="text-[#E4002B] font-medium">{story.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{story.date}</span>
                  </div>
                  <Link to={`/news/${story.slug}`}>
                    <h3 className="font-display font-semibold text-[19px] leading-snug text-[#111111] group-hover:text-[#E4002B] transition-colors">
                      {story.title}
                    </h3>
                  </Link>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#6B6B6B] flex-1">
                    {story.excerpt}
                  </p>
                  <div className="mt-5">
                    <Link
                      to={`/news/${story.slug}`}
                      className="inline-flex items-center gap-1.5 font-display font-semibold text-[14px] text-[#E4002B] hover:underline"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  aria-current={num === safePage ? 'page' : undefined}
                  className={`w-11 h-11 rounded-full font-display font-semibold text-[15px] transition-colors ${
                    num === safePage
                      ? 'bg-[#E4002B] text-white'
                      : 'bg-[#F6F7F9] text-[#111111] hover:bg-[#FDECEE] hover:text-[#E4002B]'
                  }`}
                >
                  {num}
                </button>
              ))}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
