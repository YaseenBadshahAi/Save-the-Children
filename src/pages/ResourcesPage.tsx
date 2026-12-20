import React, { useMemo, useState } from 'react';
import { FileText, Download, Search, Check } from 'lucide-react';
import { RESOURCE_GROUPS } from '../data/content';
import { SEO } from '../components/SEO';
import { PageBanner } from '../components/PageBanner';

export function ResourcesPage() {
  const [query, setQuery] = useState('');
  const [downloadedTitle, setDownloadedTitle] = useState<string | null>(null);

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return RESOURCE_GROUPS;
    return RESOURCE_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          group.title.toLowerCase().includes(q) ||
          item.year.toLowerCase().includes(q)
      ),
    })).filter((g) => g.items.length > 0);
  }, [query]);

  const handleDownloadDemo = (title: string) => {
    setDownloadedTitle(title);
    setTimeout(() => setDownloadedTitle(null), 3000);
  };

  return (
    <>
      <SEO
        title="Resources and Reports | Annual Reports, Policies and Publications"
        description="Browse and download Save the Children annual reports, audited financial statements, research publications, safeguarding policies, media kits, and tenders."
      />

      <PageBanner
        plainTitle="Resources and"
        accentTitle="Reports"
        description="Open access to our annual reports, audited financials, policy frameworks, field publications, and procurement notices."
        breadcrumbs={[{ label: 'Resources' }]}
      />

      <section className="py-14 md:py-20 bg-white">
        <div className="container-stc">
          {/* Search box */}
          <div className="max-w-xl mb-12 relative">
            <label htmlFor="resource-search" className="sr-only">
              Search reports and resources
            </label>
            <Search
              className="w-5 h-5 text-[#6B6B6B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="resource-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search annual reports, policies, publications..."
              className="w-full rounded-full border border-[#E8E8E8] bg-[#F6F7F9] pl-12 pr-5 py-3.5 text-[15.5px] text-[#111111] placeholder:text-[#6B6B6B] focus:bg-white focus:border-[#E4002B] focus:outline-none focus:ring-2 focus:ring-[#FF3B4F]/25"
            />
          </div>

          {downloadedTitle && (
            <div
              role="status"
              className="mb-8 rounded-[14px] bg-[#FDECEE] px-5 py-3.5 text-[14px] text-[#B30022] flex items-center gap-2.5"
            >
              <Check className="w-4 h-4 shrink-0" />
              <span>
                Placeholder file notice: Attach the verified PDF for <strong>{downloadedTitle}</strong> before launch.
              </span>
            </div>
          )}

          {filteredGroups.length === 0 ? (
            <div className="py-16 text-center bg-[#F6F7F9] rounded-[20px]">
              <p className="text-[16px] text-[#6B6B6B]">
                No resources matched “<span className="font-medium text-[#111111]">{query}</span>”.
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {filteredGroups.map((group) => (
                <div key={group.id} id={group.id} className="scroll-mt-24">
                  <h2 className="font-display font-bold text-[22px] text-[#111111] mb-4 pb-2 border-b border-[#E8E8E8]">
                    {group.title}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {group.items.map((item) => (
                      <div
                        key={item.title}
                        className="bg-white border border-[#E8E8E8] rounded-[16px] p-5 flex flex-col justify-between gap-4 hover:shadow-card hover:border-[#E4002B]/40 transition-all"
                      >
                        <div className="flex items-start gap-3.5">
                          <span className="w-11 h-11 rounded-[12px] icon-glass-blush text-[#E4002B] flex items-center justify-center shrink-0">
                            <FileText className="w-5 h-5 relative z-10" aria-hidden="true" />
                          </span>
                          <div>
                            <h3 className="font-display font-semibold text-[15.5px] leading-snug text-[#111111]">
                              {item.title}
                            </h3>
                            <p className="mt-1 text-[13px] text-[#6B6B6B]">
                              {item.year} <span aria-hidden="true">·</span> {item.size}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDownloadDemo(item.title)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F6F7F9] text-[#111111] hover:bg-[#E4002B] hover:text-white font-display font-medium text-[13.5px] py-2.5 px-4 min-h-[40px] transition-colors"
                        >
                          <Download className="w-4 h-4" aria-hidden="true" />
                          <span>Download PDF</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
