import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { FaFacebookF, FaXTwitter, FaYoutube, FaInstagram, FaLinkedinIn } from 'react-icons/fa6';
import { REGIONAL_OFFICES, SITE_INFO } from '../data/content';
import { SEO } from '../components/SEO';
import { PageBanner } from '../components/PageBanner';
import { FormField, inputBaseClass } from '../components/FormField';
import { Button } from '../components/Button';

const SUBJECTS = [
  'General Inquiry',
  'Donation',
  'Volunteering',
  'Partnership',
  'Media',
  'Report a Concern',
];

const socials = [
  { name: 'Facebook', href: SITE_INFO.social.facebook, Icon: FaFacebookF },
  { name: 'X', href: SITE_INFO.social.x, Icon: FaXTwitter },
  { name: 'YouTube', href: SITE_INFO.social.youtube, Icon: FaYoutube },
  { name: 'Instagram', href: SITE_INFO.social.instagram, Icon: FaInstagram },
  { name: 'LinkedIn', href: SITE_INFO.social.linkedin, Icon: FaLinkedinIn },
];

export function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: SUBJECTS[0],
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!form.message.trim()) {
      setError('Please include a short message.');
      return;
    }
    setError('');
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', subject: SUBJECTS[0], message: '' });
  };

  return (
    <>
      <SEO
        title="Contact Save the Children | Get in Touch"
        description="Contact our team with general inquiries, donation questions, partnership ideas, media requests, or child safeguarding concerns."
      />

      <PageBanner
        plainTitle="Contact"
        accentTitle="Us"
        description="Have a question, partnership proposal, or concern to report? Reach our team anytime."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="py-14 md:py-20 bg-[#F6F7F9]">
        <div className="container-stc grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-[24px] shadow-card p-7 sm:p-9">
            <h2 className="font-display font-bold text-[24px] text-[#111111] mb-2">
              Send Us a Message
            </h2>
            <p className="text-[15px] text-[#6B6B6B] mb-7">
              Fields marked with * are required. (Prototype form — submissions stay in your browser.)
            </p>

            {submitted ? (
              <div role="status" className="rounded-[20px] bg-[#FDECEE] p-7 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#E4002B] mx-auto mb-3" aria-hidden="true" />
                <h3 className="font-display font-bold text-[22px] text-[#111111]">
                  Message Sent!
                </h3>
                <p className="mt-2 text-[15px] text-[#333333] max-w-md mx-auto">
                  Thank you for reaching out. In a live deployment, our team would reply within two business days.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 rounded-full bg-[#E4002B] text-white font-display font-semibold text-[14px] px-6 py-2.5 hover:bg-[#B30022] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField id="contact-name" label="Full Name" required>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className={inputBaseClass}
                    />
                  </FormField>
                  <FormField id="contact-email" label="Email Address" required>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className={inputBaseClass}
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField id="contact-phone" label="Phone Number">
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className={inputBaseClass}
                    />
                  </FormField>
                  <FormField id="contact-subject" label="Subject">
                    <select
                      id="contact-subject"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className={inputBaseClass}
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </FormField>
                </div>

                <FormField id="contact-message" label="Message" required>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help?"
                    className={inputBaseClass}
                  />
                </FormField>

                {error && (
                  <p role="alert" className="text-[14px] font-medium text-[#B30022]">
                    {error}
                  </p>
                )}

                <Button type="submit" variant="primary" className="mt-2">
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </form>
            )}
          </div>

          {/* Right column: Head Office, Regional Offices, Socials, Map placeholder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-[24px] shadow-card p-7">
              <h2 className="font-display font-bold text-[20px] text-[#111111] mb-4">
                Head Office <span className="text-[13px] font-normal text-[#6B6B6B]">(Placeholder)</span>
              </h2>
              <ul className="space-y-3.5 text-[15px] text-[#333333]">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#E4002B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{SITE_INFO.headOfficeAddress}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#E4002B] shrink-0" aria-hidden="true" />
                  <a href={`tel:${SITE_INFO.officePhone}`} className="hover:text-[#E4002B]">
                    {SITE_INFO.officePhone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#E4002B] shrink-0" aria-hidden="true" />
                  <a href={`mailto:${SITE_INFO.generalEmail}`} className="hover:text-[#E4002B]">
                    {SITE_INFO.generalEmail}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#E4002B] shrink-0" aria-hidden="true" />
                  <span>{SITE_INFO.officeHours}</span>
                </li>
              </ul>

              <div className="mt-6 pt-5 border-t border-[#E8E8E8] flex items-center gap-2.5">
                {socials.map(({ name, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="w-11 h-11 rounded-full icon-glass-dark text-white flex items-center justify-center"
                  >
                    <Icon className="w-4 h-4 relative z-10" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Regional Offices */}
            <div className="bg-white rounded-[24px] shadow-card p-7">
              <h3 className="font-display font-bold text-[18px] text-[#111111] mb-4">
                Regional Offices
              </h3>
              <ul className="divide-y divide-[#E8E8E8]">
                {REGIONAL_OFFICES.map((office) => (
                  <li key={office.name} className="py-3 first:pt-0 last:pb-0">
                    <div className="font-display font-semibold text-[15px] text-[#111111]">
                      {office.name}
                    </div>
                    <div className="text-[13.5px] text-[#6B6B6B]">{office.address}</div>
                    <div className="text-[13.5px] text-[#E4002B] font-medium mt-0.5">
                      {office.phone}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Map placeholder */}
            <div className="rounded-[24px] overflow-hidden border border-[#E8E8E8] bg-[#FDECEE] p-8 text-center">
              <MapPin className="w-8 h-8 text-[#E4002B] mx-auto mb-2" aria-hidden="true" />
              <div className="font-display font-semibold text-[15px] text-[#111111]">
                Interactive Map Placeholder
              </div>
              <p className="text-[13px] text-[#6B6B6B] mt-1">
                Embed your verified head office Google Map iframe here prior to launch.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
