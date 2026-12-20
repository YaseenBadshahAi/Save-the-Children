import React from 'react';
import { LEGAL_DOCS } from '../data/content';
import { SEO } from '../components/SEO';
import { PageBanner } from '../components/PageBanner';

interface LegalPageProps {
  docKey: keyof typeof LEGAL_DOCS;
}

export function LegalPage({ docKey }: LegalPageProps) {
  const doc = LEGAL_DOCS[docKey];

  return (
    <>
      <SEO
        title={`${doc.title} | Save the Children`}
        description={`${doc.title} for Save the Children. Placeholder policy text to be verified prior to publication.`}
      />

      <PageBanner
        plainTitle={doc.title}
        accentTitle=""
        description={`Last updated: ${doc.updated}`}
        breadcrumbs={[{ label: doc.title }]}
      />

      <section className="py-14 md:py-20 bg-white">
        <div className="container-stc">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Desktop Table of Contents */}
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-24 bg-[#F6F7F9] rounded-[16px] p-5">
                <h2 className="font-display font-semibold text-[14px] text-[#111111] mb-3">
                  On This Page
                </h2>
                <nav aria-label="Table of contents" className="space-y-2 text-[14px]">
                  {doc.sections.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="block text-[#6B6B6B] hover:text-[#E4002B] transition-colors"
                    >
                      {sec.heading}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Readable main body (max-width 800px) */}
            <div className="lg:col-span-9 max-w-[800px]">
              <div className="mb-8 rounded-[14px] bg-[#FDECEE] px-5 py-3.5 text-[14px] text-[#B30022]">
                Placeholder notice: The legal language below is sample draft copy. Have it reviewed and approved by legal counsel before live publication.
              </div>

              <div className="space-y-10">
                {doc.sections.map((sec) => (
                  <section key={sec.id} id={sec.id} className="scroll-mt-24">
                    <h2 className="font-display font-bold text-[22px] text-[#111111] mb-3">
                      {sec.heading}
                    </h2>
                    <p className="text-[16.5px] leading-[1.75] text-[#333333]">
                      {sec.body}
                    </p>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
