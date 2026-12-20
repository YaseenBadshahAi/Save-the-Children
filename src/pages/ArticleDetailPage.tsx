import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Share2, Copy } from 'lucide-react';
import { STORIES } from '../data/content';
import { SEO } from '../components/SEO';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { Button } from '../components/Button';

export function ArticleDetailPage() {
  const { slug } = useParams();
  const story = STORIES.find((s) => s.slug === slug);
  const [copied, setCopied] = useState(false);

  if (!story) {
    return (
      <div className="container-stc py-24 text-center">
        <h1 className="font-display font-bold text-[32px] text-[#111111]">Story not found</h1>
        <p className="mt-3 text-[#6B6B6B]">We couldn’t find that article. Explore all our latest stories instead.</p>
        <div className="mt-6">
          <Button variant="primary" to="/news">
            <span>Back to News and Stories</span>
          </Button>
        </div>
      </div>
    );
  }

  const related = STORIES.filter((s) => s.id !== story.id).slice(0, 3);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <SEO title={`${story.title} | Save the Children`} description={story.excerpt} />

      <PageBanner
        plainTitle={story.title}
        accentTitle=""
        breadcrumbs={[
          { label: 'News and Stories', to: '/news' },
          { label: story.category },
        ]}
      />

      <article className="py-12 md:py-16 bg-white">
        <div className="container-stc max-w-[840px]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-[#6B6B6B] mb-6">
            <span className="text-[#E4002B] font-semibold">{story.category}</span>
            <span aria-hidden="true">·</span>
            <span>{story.date}</span>
            <span aria-hidden="true">·</span>
            <span>{story.author}</span>
            <span aria-hidden="true">·</span>
            <span>{story.readTime}</span>
          </div>

          <div className="rounded-[20px] overflow-hidden shadow-card aspect-[16/10] bg-[#F6F7F9] mb-10">
            <SafeImage
              src={story.image}
              alt={story.imageAlt}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-5 text-[17.5px] leading-[1.75] text-[#333333]">
            {story.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Share buttons */}
          <div className="mt-10 pt-8 border-t border-[#E8E8E8] flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/news"
              className="inline-flex items-center gap-2 font-display font-semibold text-[14.5px] text-[#111111] hover:text-[#E4002B]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Stories</span>
            </Link>

            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-[13.5px] text-[#6B6B6B] mr-1">
                <Share2 className="w-4 h-4 text-[#E4002B]" aria-hidden="true" />
                Share:
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E8] px-4 py-2 text-[13px] font-medium text-[#111111] hover:border-[#E4002B] hover:text-[#E4002B] transition-colors"
              >
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                {copied ? 'Copied' : 'Copy Link'}
              </button>
              <a
                href={`https://x.com/intent/tweet?text=${encodeURIComponent(story.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#111111] text-white px-4 py-2 text-[13px] font-medium hover:bg-[#E4002B] transition-colors"
              >
                X
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* Related stories */}
      <section className="py-16 bg-[#F6F7F9]">
        <div className="container-stc">
          <h2 className="font-display font-bold text-[26px] text-[#111111] mb-8">
            Related <span className="text-[#E4002B]">Stories</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/news/${item.slug}`}
                className="group bg-white rounded-[20px] shadow-card overflow-hidden flex flex-col hover:-translate-y-1 transition-transform"
              >
                <div className="aspect-[4/3] bg-[#F6F7F9] overflow-hidden">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-[12.5px] font-medium text-[#E4002B] mb-1.5">
                    {item.category}
                  </span>
                  <h3 className="font-display font-semibold text-[17px] text-[#111111] group-hover:text-[#E4002B]">
                    {item.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#E4002B]">
                    Read More <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
