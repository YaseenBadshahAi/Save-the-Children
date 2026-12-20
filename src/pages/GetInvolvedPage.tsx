import React, { useState } from 'react';
import {
  Users,
  Handshake,
  Heart,
  Briefcase,
  Share2,
  CheckCircle2,
  ArrowRight,
  Copy,
} from 'lucide-react';
import { JOBS_LIST } from '../data/content';
import { SEO } from '../components/SEO';
import { PageBanner } from '../components/PageBanner';
import { SectionTitle } from '../components/SectionTitle';
import { FormField, inputBaseClass } from '../components/FormField';
import { Button } from '../components/Button';

export function GetInvolvedPage() {
  const [volForm, setVolForm] = useState({ name: '', email: '', interest: 'Community Education', message: '' });
  const [volErr, setVolErr] = useState('');
  const [volDone, setVolDone] = useState(false);

  const [partForm, setPartForm] = useState({ org: '', contact: '', email: '', note: '' });
  const [partErr, setPartErr] = useState('');
  const [partDone, setPartDone] = useState(false);

  const [copied, setCopied] = useState(false);

  const submitVolunteer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volForm.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(volForm.email)) {
      setVolErr('Please enter your name and a valid email address.');
      return;
    }
    setVolErr('');
    setVolDone(true);
    setVolForm({ name: '', email: '', interest: 'Community Education', message: '' });
  };

  const submitPartner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partForm.org.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(partForm.email)) {
      setPartErr('Please enter your organization name and a valid email address.');
      return;
    }
    setPartErr('');
    setPartDone(true);
    setPartForm({ org: '', contact: '', email: '', note: '' });
  };

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <SEO
        title="Get Involved | Volunteer, Partner and Fundraise for Children"
        description="Join our movement for children. Volunteer your skills, partner with us, launch a fundraiser, explore careers, or spread the word."
      />

      <PageBanner
        plainTitle="Get"
        accentTitle="Involved"
        description="Every child needs champions. Whether you give your time, voice, or partnership, you help build a brighter future."
        breadcrumbs={[{ label: 'Get Involved' }]}
      />

      {/* Quick overview cards */}
      <section className="py-12 bg-white">
        <div className="container-stc grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: Users, title: 'Volunteer', desc: 'Share time and skills with local programs.', href: '#volunteer' },
            { icon: Handshake, title: 'Partner With Us', desc: 'Build shared social impact initiatives.', href: '#partner' },
            { icon: Heart, title: 'Fundraise', desc: 'Rally friends or become a monthly giver.', href: '#fundraise' },
            { icon: Briefcase, title: 'Careers & Internships', desc: 'Explore current mission-led roles.', href: '#careers' },
          ].map(({ icon: Icon, title, desc, href }) => (
            <a
              key={title}
              href={href}
              className="rounded-[20px] border border-[#E8E8E8] p-6 hover:shadow-card hover:border-[#E4002B]/40 transition-all group"
            >
              <span className="w-12 h-12 rounded-full icon-glass-blush flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-[#E4002B] relative z-10" aria-hidden="true" />
              </span>
              <h2 className="font-display font-semibold text-[18px] text-[#111111] group-hover:text-[#E4002B]">
                {title}
              </h2>
              <p className="mt-1.5 text-[14.5px] text-[#6B6B6B]">{desc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Volunteer & Partner Forms */}
      <section className="py-12 md:py-16 bg-[#F6F7F9]">
        <div className="container-stc grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Volunteer Form */}
          <div id="volunteer" className="bg-white rounded-[20px] p-7 sm:p-8 shadow-card scroll-mt-24">
            <SectionTitle plain="Volunteer" accent="Application" as="h2" />
            <p className="mt-2.5 text-[15px] text-[#6B6B6B]">
              Tell us how you would like to contribute. (Prototype form — no data leaves your browser.)
            </p>
            {volDone ? (
              <div role="status" className="mt-6 rounded-[16px] bg-[#FDECEE] p-5 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#E4002B] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display font-semibold text-[#111111]">Application received</p>
                  <p className="text-[14px] text-[#333333] mt-1">
                    Thank you for stepping up! Our volunteer coordinator would follow up with next steps.
                  </p>
                  <button
                    type="button"
                    onClick={() => setVolDone(false)}
                    className="mt-3 text-[13.5px] font-semibold text-[#E4002B] hover:underline"
                  >
                    Submit another application
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submitVolunteer} noValidate className="mt-6 space-y-4">
                <FormField id="vol-name" label="Full Name" required>
                  <input
                    id="vol-name"
                    type="text"
                    value={volForm.name}
                    onChange={(e) => setVolForm({ ...volForm, name: e.target.value })}
                    placeholder="Your name"
                    className={inputBaseClass}
                  />
                </FormField>
                <FormField id="vol-email" label="Email Address" required>
                  <input
                    id="vol-email"
                    type="email"
                    value={volForm.email}
                    onChange={(e) => setVolForm({ ...volForm, email: e.target.value })}
                    placeholder="you@example.com"
                    className={inputBaseClass}
                  />
                </FormField>
                <FormField id="vol-interest" label="Area of Interest">
                  <select
                    id="vol-interest"
                    value={volForm.interest}
                    onChange={(e) => setVolForm({ ...volForm, interest: e.target.value })}
                    className={inputBaseClass}
                  >
                    <option>Community Education</option>
                    <option>Health & Nutrition Drives</option>
                    <option>Events & Fundraising</option>
                    <option>Digital & Communications</option>
                  </select>
                </FormField>
                <FormField id="vol-msg" label="Short Note">
                  <textarea
                    id="vol-msg"
                    rows={3}
                    value={volForm.message}
                    onChange={(e) => setVolForm({ ...volForm, message: e.target.value })}
                    placeholder="Share your availability or relevant skills..."
                    className={inputBaseClass}
                  />
                </FormField>
                {volErr && <p role="alert" className="text-[13.5px] text-[#B30022] font-medium">{volErr}</p>}
                <Button type="submit" variant="primary" className="w-full sm:w-auto">
                  <span>Submit Application</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </form>
            )}
          </div>

          {/* Partner Form */}
          <div id="partner" className="bg-white rounded-[20px] p-7 sm:p-8 shadow-card scroll-mt-24">
            <SectionTitle plain="Partner With" accent="Us" as="h2" />
            <p className="mt-2.5 text-[15px] text-[#6B6B6B]">
              Corporations, foundations, and schools can co-create lasting impact for children.
            </p>
            {partDone ? (
              <div role="status" className="mt-6 rounded-[16px] bg-[#FDECEE] p-5 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#E4002B] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display font-semibold text-[#111111]">Partnership inquiry sent</p>
                  <p className="text-[14px] text-[#333333] mt-1">
                    Thank you! Our partnerships desk appreciates your interest in collaborating.
                  </p>
                  <button
                    type="button"
                    onClick={() => setPartDone(false)}
                    className="mt-3 text-[13.5px] font-semibold text-[#E4002B] hover:underline"
                  >
                    Send another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submitPartner} noValidate className="mt-6 space-y-4">
                <FormField id="part-org" label="Organization Name" required>
                  <input
                    id="part-org"
                    type="text"
                    value={partForm.org}
                    onChange={(e) => setPartForm({ ...partForm, org: e.target.value })}
                    placeholder="Company or Foundation"
                    className={inputBaseClass}
                  />
                </FormField>
                <FormField id="part-contact" label="Contact Person">
                  <input
                    id="part-contact"
                    type="text"
                    value={partForm.contact}
                    onChange={(e) => setPartForm({ ...partForm, contact: e.target.value })}
                    placeholder="Your name"
                    className={inputBaseClass}
                  />
                </FormField>
                <FormField id="part-email" label="Work Email" required>
                  <input
                    id="part-email"
                    type="email"
                    value={partForm.email}
                    onChange={(e) => setPartForm({ ...partForm, email: e.target.value })}
                    placeholder="name@organization.org"
                    className={inputBaseClass}
                  />
                </FormField>
                <FormField id="part-note" label="How would you like to partner?">
                  <textarea
                    id="part-note"
                    rows={3}
                    value={partForm.note}
                    onChange={(e) => setPartForm({ ...partForm, note: e.target.value })}
                    placeholder="Sponsorship, employee giving, in-kind supplies..."
                    className={inputBaseClass}
                  />
                </FormField>
                {partErr && <p role="alert" className="text-[13.5px] text-[#B30022] font-medium">{partErr}</p>}
                <Button type="submit" variant="primary" className="w-full sm:w-auto">
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Fundraise & Become a Monthly Giver */}
      <section id="fundraise" className="py-16 bg-white scroll-mt-24">
        <div className="container-stc grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-[24px] bg-[#FDECEE] p-8 md:p-10">
            <h2 className="font-display font-bold text-[26px] text-[#111111]">
              Fundraise for <span className="text-[#E4002B]">Children</span>
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#333333]">
              Turn birthdays, community runs, or school drives into school kits, clean water, and emergency warmth for children.
            </p>
            <div className="mt-6">
              <Button variant="small" to="/contact">
                <span>Request Fundraising Kit</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="rounded-[24px] bg-gradient-to-br from-[#E4002B] to-[#B30022] text-white p-8 md:p-10">
            <h2 className="font-display font-bold text-[26px] text-white">
              Become a Monthly Giver
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-white/90">
              Steady monthly support helps our teams stay in communities year-round and act immediately when disasters strike.
            </p>
            <div className="mt-6">
              <Button variant="white" to="/donate?frequency=monthly">
                <span>Give Monthly</span>
                <Heart className="w-4 h-4 fill-[#E4002B] text-[#E4002B]" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Careers & Internships */}
      <section id="careers" className="py-16 bg-[#F6F7F9] scroll-mt-24">
        <div className="container-stc">
          <SectionTitle plain="Careers and" accent="Internships" />
          <div className="mt-8 bg-white rounded-[20px] shadow-card divide-y divide-[#E8E8E8] overflow-hidden">
            {JOBS_LIST.map((job) => (
              <div
                key={job.title}
                className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FDECEE]/40 transition-colors"
              >
                <div>
                  <h3 className="font-display font-semibold text-[18px] text-[#111111]">
                    {job.title}
                  </h3>
                  <p className="text-[14px] text-[#6B6B6B] mt-1">
                    {job.location} <span aria-hidden="true">·</span> {job.type}
                  </p>
                </div>
                <Button variant="outlineRed" to="/contact">
                  <span>Apply via Contact</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Spread the Word */}
      <section className="py-16 bg-white">
        <div className="container-stc text-center max-w-2xl">
          <span className="w-14 h-14 rounded-full icon-glass-blush text-[#E4002B] flex items-center justify-center mx-auto mb-4">
            <Share2 className="w-6 h-6 relative z-10" aria-hidden="true" />
          </span>
          <h2 className="font-display font-bold text-[26px] text-[#111111]">
            Spread the <span className="text-[#E4002B]">Word</span>
          </h2>
          <p className="mt-3 text-[16px] text-[#6B6B6B]">
            Share our mission with your friends, family, and network so more children can thrive.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleCopyShare}
              className="inline-flex items-center gap-2 rounded-full border border-[#E8E8E8] bg-white px-5 py-2.5 min-h-[44px] font-display font-medium text-[14px] text-[#111111] hover:border-[#E4002B] hover:text-[#E4002B] transition-colors"
            >
              <Copy className="w-4 h-4" aria-hidden="true" />
              <span>{copied ? 'Link Copied!' : 'Copy Website Link'}</span>
            </button>
            <a
              href={`https://x.com/intent/tweet?text=${encodeURIComponent('Every child deserves a future. Join Save the Children.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#111111] text-white px-5 py-2.5 min-h-[44px] font-display font-medium text-[14px] hover:bg-[#E4002B] transition-colors"
            >
              <span>Share on X</span>
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://example.org')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#111111] text-white px-5 py-2.5 min-h-[44px] font-display font-medium text-[14px] hover:bg-[#E4002B] transition-colors"
            >
              <span>Share on Facebook</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
