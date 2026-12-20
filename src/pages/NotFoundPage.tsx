import React from 'react';
import { Heart, Home } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Button } from '../components/Button';
import { HandDrawnHeart } from '../components/IconsAndArt';

export function NotFoundPage() {
  return (
    <>
      <SEO
        title="Page Not Found | Save the Children"
        description="The page you requested could not be found. Return home or donate to support children."
      />

      <section className="py-20 md:py-28 bg-white">
        <div className="container-stc text-center max-w-xl">
          <div className="relative inline-flex items-center justify-center w-28 h-28 rounded-full icon-glass-blush mb-7">
            <span className="font-display font-extrabold text-[40px] text-[#E4002B] relative z-10">404</span>
            <HandDrawnHeart
              color="#E4002B"
              className="w-10 h-10 absolute -top-2 -right-3 rotate-12"
            />
          </div>

          <h1 className="font-display font-bold text-[32px] sm:text-[40px] leading-tight text-[#111111] text-balance">
            This page got lost, but children still need <span className="text-[#E4002B]">you</span>
          </h1>
          <p className="mt-4 text-[16.5px] text-[#6B6B6B]">
            The link you followed may have moved or no longer exists. You can head back home or support our programs directly.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Button variant="secondary" to="/">
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Return Home</span>
            </Button>
            <Button variant="primary" to="/donate">
              <span>Donate Now</span>
              <Heart className="w-4 h-4 fill-white text-white" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
