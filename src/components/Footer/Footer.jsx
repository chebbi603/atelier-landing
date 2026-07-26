import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MapPin, ArrowUpRight } from '@phosphor-icons/react';
import siteConfig from '../../config/siteConfig';

export default function Footer({ isPreloaded = false, isHeroFooter = false }) {
  const footerRef = useRef(null);

  useEffect(() => {
    if (!isPreloaded) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.footer-divider, .footer-content > *',
        { opacity: 0, filter: 'blur(10px)', y: 25 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          stagger: prefersReducedMotion ? 0 : 0.1,
          duration: prefersReducedMotion ? 0.01 : 1.2,
          delay: prefersReducedMotion ? 0 : 0.4,
          ease: 'power4.out',
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, [isPreloaded]);

  const containerClass = isHeroFooter
    ? 'hero-footer absolute bottom-0 left-0 right-0 z-20 px-6 md:px-14 pb-5 md:pb-8 bg-transparent pointer-events-auto'
    : 'footer relative w-full z-50 px-6 md:px-14 py-8 bg-black border-t border-white/10 pointer-events-auto';

  return (
    <footer ref={footerRef} className={containerClass}>
      <div className="footer-divider w-full h-[1px] bg-white/20 mb-3.5 md:mb-5 opacity-0" />
      <div className="footer-content relative flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 sm:gap-4 font-mono text-[0.75rem] md:text-xs tracking-wider text-white/60 uppercase select-none">
        {/* Left Item */}
        <div className="footer-item flex items-center gap-1.5 whitespace-nowrap opacity-0">
          <MapPin size={13} weight="fill" className="text-white/40" />
          <span>{siteConfig.locationLabel}</span>
        </div>

        {/* Center Tagline */}
        <div className="footer-item hidden sm:flex items-center opacity-0 text-white/40">
          <span>BUILT CLOSE TO THE WORK</span>
        </div>

        {/* Right Item */}
        <div className="footer-socials flex items-center gap-6 opacity-0">
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link inline-flex items-center gap-1 text-white/70 hover:text-white transition-colors duration-200"
          >
            <span>LINKEDIN</span>
            <ArrowUpRight size={13} weight="bold" className="opacity-70" />
          </a>
        </div>
      </div>
    </footer>
  );
}
