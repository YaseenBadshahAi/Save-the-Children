import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  Phone,
  Mail,
  ShieldAlert,
  AlertTriangle,
} from 'lucide-react';
import { PROGRAM_DETAILS, SITE_INFO } from '../data/content';
import { SEO } from '../components/SEO';
import { PageBanner } from '../components/PageBanner';
import { SectionTitle } from '../components/SectionTitle';
import { Button } from '../components/Button';
import { SafeImage } from '../components/SafeImage';

interface ProgramDetailPageProps {
  programKey: keyof typeof PROGRAM_DETAILS;
}

export function ProgramDetailPage({ programKey }: ProgramDetailPageProps) {
  const data = PROGRAM_DETAILS[programKey];

  const appealPct = data.emergencyAppeal
    ? Math.min(100, Math.round((data.emergencyAppeal.raised / data.emergencyAppeal.goal) * 100))
    : 0;

  return (
    <>
      <SEO title={data.seoTitle} description={data.seoDesc} />

      <PageBanner
        plainTitle={data.heroPlain}
        accentTitle={data.heroAccent}
        description={data.seoDesc}
        breadcrumbs={[{ label: 'Our Work', to: '/our-work' }, { label: data.heroAccent }]}
      />

      {/* Emergency Appeal Banner (Emergency Response only) */}
      {data.emergencyAppeal && (
        <section className="px-4 sm:px-6 pt-10 bg-white">
          <div className="max-w-[1200px] mx-auto rounded-[24px] bg-gradient-to-r from-[#E4002B] to-[#B30022] text-white p-7 md:p-9 shadow-card">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[13px] font-display font-medium uppercase tracking-wider text-white/90 mb-2">
                  <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                  <span>Active Appeal</span>
                </div>
                <h2 className="font-display font-bold text-[22px] sm:text-[26px] leading-snug text-white">
                  {data.emergencyAppeal.title}
                </h2>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-[14px] font-medium mb-1.5 tabular-nums">
                    <span>${data.emergencyAppeal.raised.toLocaleString()} raised</span>
                    <span>Goal: ${data.emergencyAppeal.goal.toLocaleString()} ({appealPct}%)</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-white/25 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-white transition-all duration-700"
                      style={{ width: `${appealPct}%` }}
                    />
                  </div>
                  <p className="mt-2 text-[12.5px] text-white/80">{data.emergencyAppeal.note}</p>
                </div>
              </div>
              <Button variant="white" to="/donate">
                <span>{data.ctaLabel}</span>
                <Heart className="w-4 h-4 fill-[#E4002B] text-[#E4002B]" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Challenge & Hero Photo */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-stc grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <SectionTitle plain="The" accent="Challenge" />
            <h3 className="mt-3 font-display font-semibold text-[20px] text-[#111111]">
              {data.challengeTitle}
            </h3>
            <p className="mt-3 text-[16.5px] leading-[1.7] text-[#333333]">
              {data.challengeText}
            </p>
            <div className="mt-7">
              <Button variant="primary" to="/donate">
                <span>{data.ctaLabel}</span>
                <Heart className="w-4 h-4 fill-white text-white" aria-hidden="true" />
              </Button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-[20px] overflow-hidden shadow-card aspect-[4/3] bg-[#F6F7F9]">
              <SafeImage
                src={data.heroImage}
                alt={data.heroImageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Six Solutions */}
      <section className="py-16 md:py-20 bg-[#F6F7F9]">
        <div className="container-stc">
          <SectionTitle plain="How We" accent="Respond" align="center" />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.solutions.map((sol) => (
              <div key={sol.title} className="bg-white rounded-[20px] p-7 shadow-card">
                <div className="w-11 h-11 rounded-full icon-glass-blush flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-5 h-5 text-[#E4002B] relative z-10" aria-hidden="true" />
                </div>
                <h3 className="font-display font-semibold text-[18px] text-[#111111]">
                  {sol.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#6B6B6B]">
                  {sol.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Report a Concern Box (Child Protection only) */}
      {data.safeguardingBox && (
        <section className="py-12 px-4 sm:px-6 bg-white">
          <div className="max-w-[1200px] mx-auto rounded-[24px] bg-[#E4002B] text-white p-8 md:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 font-display font-semibold text-[14px] uppercase tracking-wider text-white/90 mb-2">
                  <ShieldAlert className="w-5 h-5" aria-hidden="true" />
                  <span>Confidential Safeguarding Helpline</span>
                </div>
                <h2 className="font-display font-bold text-[26px] text-white">
                  Report a Concern
                </h2>
                <p className="mt-2 text-[16px] text-white/90 leading-relaxed">
                  If you suspect a child is experiencing harm, abuse, labor, or neglect, reach our confidential helpline immediately. Contact details below are placeholders.
                </p>
                <div className="mt-5 flex flex-wrap gap-6 text-[15.5px] font-medium">
                  <a href={`tel:${SITE_INFO.helplinePhone}`} className="inline-flex items-center gap-2 hover:underline">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>{SITE_INFO.helplinePhone}</span>
                  </a>
                  <a href={`mailto:${SITE_INFO.helplineEmail}`} className="inline-flex items-center gap-2 hover:underline">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{SITE_INFO.helplineEmail}</span>
                  </a>
                </div>
              </div>
              <Button variant="white" to="/child-safeguarding-policy">
                <span>Read Safeguarding Policy</span>
                <ArrowRight className="w-4 h-4 text-[#E4002B]" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Impact Counters */}
      <section className="py-16 bg-white">
        <div className="container-stc">
          <div className="bg-[#FDECEE] rounded-[28px] p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {data.impactCounters.map((counter) => (
                <div key={counter.label}>
                  <div className="font-display font-extrabold text-[36px] md:text-[42px] text-[#E4002B] tabular-nums">
                    {counter.value}
                  </div>
                  <div className="mt-1 text-[15px] font-medium text-[#111111]">
                    {counter.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Donation Tiers */}
      <section className="py-16 md:py-20 bg-[#F6F7F9]">
        <div className="container-stc">
          <SectionTitle plain="Your Gift Makes It" accent="Possible" align="center" />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.tiers.map((tier) => (
              <div
                key={tier.amount}
                className="bg-white rounded-[20px] p-7 shadow-card flex flex-col items-center text-center"
              >
                <div className="font-display font-extrabold text-[36px] text-[#111111] tabular-nums">
                  ${tier.amount}
                </div>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#6B6B6B] flex-1">
                  {tier.desc}
                </p>
                <Link
                  to={`/donate?amount=${tier.amount}`}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E4002B] text-white font-display font-semibold text-[15px] py-3 min-h-[46px] hover:bg-[#B30022] transition-colors"
                >
                  <span>Give ${tier.amount}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
