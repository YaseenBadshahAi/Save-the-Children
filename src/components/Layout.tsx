import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { NewsletterStrip } from './NewsletterStrip';
import { Footer } from './Footer';
import { CookieConsent } from './CookieConsent';
import { FloatingDonateButton } from './FloatingDonateButton';
import { Toast } from './Toast';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#333333] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[#E4002B] focus:text-white focus:px-4 focus:py-2 focus:rounded-full"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <NewsletterStrip onSuccessToast={setToastMsg} />
      <Footer expanded={!isHome} />
      <CookieConsent />
      <FloatingDonateButton />
      <Toast message={toastMsg} onClose={() => setToastMsg(null)} />
    </div>
  );
}
