import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import { FaFacebookF, FaXTwitter, FaYoutube, FaInstagram, FaLinkedinIn } from 'react-icons/fa6';
import { NEWSLETTER, SITE_INFO } from '../data/content';

interface NewsletterStripProps {
  onSuccessToast?: (msg: string) => void;
}

const socialItems = [
  { name: 'Facebook', href: SITE_INFO.social.facebook, Icon: FaFacebookF },
  { name: 'X', href: SITE_INFO.social.x, Icon: FaXTwitter },
  { name: 'YouTube', href: SITE_INFO.social.youtube, Icon: FaYoutube },
  { name: 'Instagram', href: SITE_INFO.social.instagram, Icon: FaInstagram },
  { name: 'LinkedIn', href: SITE_INFO.social.linkedin, Icon: FaLinkedinIn },
];

export function NewsletterStrip({ onSuccessToast }: NewsletterStripProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!valid) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
    onSuccessToast?.(NEWSLETTER.successMessage);
  };

  return (
    <section className="bg-[#F6F7F9] border-b border-[#E8E8E8] py-10 md:py-12">
      <div className="container-stc">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          {/* Left: Red outline mail icon + copy */}
          <div className="flex items-start gap-4 lg:max-w-[300px]">
            <div className="w-12 h-12 rounded-full icon-glass-blush flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-[#E4002B] relative z-10" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display font-bold text-[20px] leading-snug text-[#111111]">
                {NEWSLETTER.title}
              </h3>
              <p className="text-[14.5px] leading-snug text-[#6B6B6B] mt-1">
                {NEWSLETTER.subtitle}
              </p>
            </div>
          </div>

          {/* Center: Pill email input + red Subscribe button */}
          <div className="flex-1 max-w-lg w-full">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row gap-2.5">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                  if (subscribed) setSubscribed(false);
                }}
                placeholder={NEWSLETTER.placeholder}
                className="flex-1 rounded-full bg-white border border-[#E8E8E8] px-5 py-3 text-[15px] text-[#111111] placeholder:text-[#6B6B6B] min-h-[48px] focus:border-[#E4002B] focus:outline-none focus:ring-2 focus:ring-[#FF3B4F]/25"
              />
              <button
                type="submit"
                className="rounded-full bg-[#E4002B] text-white font-display font-semibold text-[15px] px-7 py-3 min-h-[48px] hover:bg-[#B30022] transition-colors whitespace-nowrap shrink-0"
              >
                {NEWSLETTER.buttonLabel}
              </button>
            </form>
            {error && (
              <p role="alert" className="text-[13px] font-medium text-[#B30022] mt-2 pl-4">
                {error}
              </p>
            )}
            {subscribed && !error && (
              <p role="status" className="text-[13px] font-medium text-[#111111] mt-2 pl-4">
                Subscribed! Thank you for joining our updates.
              </p>
            )}
          </div>

          {/* Right: Five black circle social icons (44px), hover turns red */}
          <div className="flex items-center gap-2.5 shrink-0">
            {socialItems.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow Save the Children on ${name}`}
                className="w-11 h-11 rounded-full icon-glass-dark text-white flex items-center justify-center"
              >
                <Icon className="w-4 h-4 relative z-10" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
