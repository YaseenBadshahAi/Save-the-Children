import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const STORAGE_KEY = 'stc_cookie_consent_v1';

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const timer = setTimeout(() => setVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore storage access errors in private iframes
    }
  }, []);

  const choose = (choice: 'accepted' | 'declined') => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage access errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="fixed bottom-20 lg:bottom-4 left-4 right-4 lg:right-auto lg:max-w-md z-[65] bg-white/95 backdrop-blur-xl rounded-[16px] shadow-[0_12px_36px_rgba(0,0,0,0.16)] border border-[#E4002B]/15 p-4 sm:p-5"
    >
      <p className="text-[13.5px] leading-relaxed text-[#333333]">
        We use essential cookies to keep this site accessible and remember your preferences. Read our{' '}
        <Link to="/privacy-policy" className="text-[#E4002B] font-medium hover:underline">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-3.5 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => choose('accepted')}
          className="rounded-full bg-[#E4002B] text-white font-display font-semibold text-[13px] px-4 py-2 min-h-[38px] hover:bg-[#B30022] transition-colors"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose('declined')}
          className="rounded-full bg-[#F6F7F9] text-[#111111] font-display font-medium text-[13px] px-4 py-2 min-h-[38px] hover:bg-[#E8E8E8] transition-colors"
        >
          Essential Only
        </button>
      </div>
    </div>
  );
}
