import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Target,
  Users,
  Lightbulb,
  Scale,
  ArrowRight,
  FileText,
  Eye,
  Compass,
  HeartHandshake,
} from 'lucide-react';
import { ABOUT_DATA, IMAGES } from '../data/content';
import { SEO } from '../components/SEO';
import { PageBanner } from '../components/PageBanner';
import { SectionTitle } from '../components/SectionTitle';
import { Button } from '../components/Button';
import { CTABanner } from '../components/CTABanner';
import { SafeImage } from '../components/SafeImage';

const valueIcons = [ShieldCheck, Target, Users, Lightbulb, Scale];

export function AboutPage() {
  return (
    <>
      <SEO
        title="About Save the Children | Our Mission, Vision and Values"
        description="Learn about our story, mission, vision, values, child rights approach, leadership team, and commitment to transparency."
      />

      <PageBanner
        plainTitle="About"
        accentTitle="Us"
        description="For over a century, we have worked alongside families and communities so every child grows up healthy, educated, and safe."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Our Story */}
      <section id="story" className="py-16 md:py-20 bg-white scroll-mt-24">
        <div className="container-stc grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <SectionTitle plain="Our" accent="Story" />
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14.5px] font-medium text-[#6B6B6B]">
              <span>
                Founded: <strong className="text-[#111111]">{ABOUT_DATA.story.founded}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Communities: <strong className="text-[#111111]">{ABOUT_DATA.story.communities}</strong>
              </span>
            </div>
            <div className="mt-5 space-y-4 text-[16.5px] leading-[1.7] text-[#333333]">
              {ABOUT_DATA.story.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-[20px] overflow-hidden shadow-card aspect-[4/3] bg-[#F6F7F9]">
              <SafeImage
                src={IMAGES.hero}
                alt="Smiling children gathered together outdoors"
                className="w-full h-full object-cover object-[70%_30%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="mission" className="py-16 bg-[#F6F7F9] scroll-mt-24">
        <div className="container-stc grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-[20px] p-8 shadow-card">
            <div className="w-12 h-12 rounded-full icon-glass-blush flex items-center justify-center mb-5">
              <Compass className="w-6 h-6 text-[#E4002B] relative z-10" aria-hidden="true" />
            </div>
            <h2 className="font-display font-bold text-[24px] text-[#111111]">Our Mission</h2>
            <p className="mt-3 text-[16.5px] leading-[1.7] text-[#333333]">
              {ABOUT_DATA.mission}
            </p>
          </div>
          <div className="bg-white rounded-[20px] p-8 shadow-card">
            <div className="w-12 h-12 rounded-full icon-glass-blush flex items-center justify-center mb-5">
              <Eye className="w-6 h-6 text-[#E4002B] relative z-10" aria-hidden="true" />
            </div>
            <h2 className="font-display font-bold text-[24px] text-[#111111]">Our Vision</h2>
            <p className="mt-3 text-[16.5px] leading-[1.7] text-[#333333]">
              {ABOUT_DATA.vision}
            </p>
          </div>
        </div>
      </section>

      {/* Five Core Values */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-stc">
          <SectionTitle plain="Our Core" accent="Values" align="center" />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {ABOUT_DATA.values.map((val, idx) => {
              const Icon = valueIcons[idx % valueIcons.length];
              return (
                <div
                  key={val.name}
                  className="bg-white border border-[#E8E8E8] rounded-[20px] p-6 flex flex-col items-start transition-transform duration-200 hover:-translate-y-1 hover:shadow-card"
                >
                  <span className="w-12 h-12 rounded-full icon-glass-blush flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#E4002B] relative z-10" aria-hidden="true" />
                  </span>
                  <h3 className="font-display font-semibold text-[18px] text-[#111111]">
                    {val.name}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#6B6B6B]">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Child Rights Approach */}
      <section className="px-4 sm:px-6 pb-16 bg-white">
        <div className="max-w-[1200px] mx-auto bg-[#FDECEE] rounded-[28px] p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10">
          <div className="w-16 h-16 rounded-full icon-glass-red text-white flex items-center justify-center shrink-0">
            <HeartHandshake className="w-7 h-7 relative z-10" aria-hidden="true" />
          </div>
          <div className="flex-1">
            <h2 className="font-display font-bold text-[24px] md:text-[28px] text-[#111111]">
              Child Rights <span className="text-[#E4002B]">Approach</span>
            </h2>
            <p className="mt-3 text-[16px] leading-[1.7] text-[#333333] max-w-3xl">
              {ABOUT_DATA.childRights}
            </p>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section id="team" className="py-16 md:py-20 bg-[#F6F7F9] scroll-mt-24">
        <div className="container-stc">
          <SectionTitle plain="Our" accent="Team" />
          <p className="mt-3 text-[16px] text-[#6B6B6B] max-w-2xl">
            Guided by educators, humanitarian specialists, and governance leaders dedicated to children’s rights. (Placeholder profiles for prototype.)
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ABOUT_DATA.team.map((member) => {
              const initials = member.name
                .split(' ')
                .filter((w) => !w.includes('.'))
                .map((w) => w[0])
                .join('')
                .slice(0, 2);

              return (
                <div key={member.name} className="bg-white rounded-[20px] p-6 shadow-card flex flex-col">
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      aria-hidden="true"
                      className="w-14 h-14 rounded-full icon-glass-blush text-[#E4002B] font-display font-bold text-[18px] flex items-center justify-center shrink-0"
                    >
                      <span className="relative z-10">{initials}</span>
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-[18px] text-[#111111]">
                        {member.name}
                      </h3>
                      <p className="text-[13.5px] font-medium text-[#E4002B]">{member.role}</p>
                    </div>
                  </div>
                  <p className="text-[14.5px] leading-[1.6] text-[#6B6B6B]">{member.bio}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Governance and Transparency */}
      <section id="governance" className="py-16 md:py-20 bg-white scroll-mt-24">
        <div className="container-stc flex flex-col md:flex-row md:items-center justify-between gap-8 border border-[#E8E8E8] rounded-[24px] p-8 md:p-10">
          <div className="max-w-2xl">
            <SectionTitle plain="Governance and" accent="Transparency" />
            <p className="mt-4 text-[16px] leading-[1.7] text-[#333333]">
              Our accounts are audited annually by independent auditors, and every safeguarding, procurement, and impact report is published openly for supporters, communities, and partners to inspect.
            </p>
            <div className="mt-4 flex items-center gap-2 text-[14px] text-[#6B6B6B]">
              <FileText className="w-4 h-4 text-[#E4002B]" aria-hidden="true" />
              <span>Find Annual Reports and Audited Statements inside Resources.</span>
            </div>
          </div>
          <div className="shrink-0">
            <Button variant="primary" to="/resources">
              <span>View Reports</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
