import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROGRAMS } from '../data/content';
import { SEO } from '../components/SEO';
import { PageBanner } from '../components/PageBanner';
import { SectionTitle } from '../components/SectionTitle';
import { CTABanner } from '../components/CTABanner';
import { SafeImage } from '../components/SafeImage';

const APPROACH_STEPS = [
  {
    num: '01',
    title: 'Community-led',
    desc: 'Parents, teachers, youth, and local leaders guide every decision so solutions reflect real priorities.',
  },
  {
    num: '02',
    title: 'Evidence-based',
    desc: 'We monitor outcomes rigorously and adapt programs using verified field data and child feedback.',
  },
  {
    num: '03',
    title: 'Inclusive',
    desc: 'We intentionally reach girls, children with disabilities, displaced families, and marginalized groups.',
  },
  {
    num: '04',
    title: 'Sustainable',
    desc: 'By training local workers and strengthening public systems, progress lasts well beyond our direct funding.',
  },
];

export function OurWorkPage() {
  return (
    <>
      <SEO
        title="Our Work | Education, Health, Child Protection and Emergency Relief"
        description="Children’s needs are connected. Explore how Save the Children delivers education, health, protection, and emergency response programs."
      />

      <PageBanner
        plainTitle="Our"
        accentTitle="Work"
        description="Children’s needs are connected. A child who is hungry cannot learn, and a child who is unsafe cannot thrive."
        breadcrumbs={[{ label: 'Our Work' }]}
      />

      {/* Four large program cards */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-stc grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROGRAMS.map((program) => (
            <Link
              key={program.id}
              to={program.route}
              className="group bg-white rounded-[20px] shadow-card overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
            >
              <div className="aspect-[16/10] bg-[#F6F7F9] overflow-hidden">
                <SafeImage
                  src={program.image}
                  alt={program.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-7 flex flex-col flex-1">
                <h2 className="font-display font-bold text-[24px] text-[#111111] group-hover:text-[#E4002B] transition-colors">
                  {program.title}
                </h2>
                <p className="mt-2.5 text-[16px] leading-[1.65] text-[#6B6B6B] flex-1">
                  {program.shortDesc}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-display font-semibold text-[14.5px] text-[#E4002B]">
                  <span>Explore Program</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Our Approach — 4 numbered steps */}
      <section id="approach" className="py-16 md:py-20 bg-[#F6F7F9] scroll-mt-24">
        <div className="container-stc">
          <SectionTitle plain="Our" accent="Approach" align="center" />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {APPROACH_STEPS.map((step) => (
              <div key={step.num} className="bg-white rounded-[20px] p-7 shadow-card">
                <span className="font-display font-extrabold text-[36px] text-[#E4002B]/25 leading-none">
                  {step.num}
                </span>
                <h3 className="mt-3 font-display font-semibold text-[20px] text-[#111111]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#6B6B6B]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
