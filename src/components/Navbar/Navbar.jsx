import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const navStamps = [
  { label: 'HOME', href: '#top' },
  { label: 'ABOUT', href: '#work' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navbar({ isPreloaded = false, isLightSurging = false }) {
  const navRef = useRef(null);
  const [activeStamp, setActiveStamp] = useState('HOME');

  useEffect(() => {
    if (!isPreloaded) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.nav-brand, .nav-stamp-item',
        { opacity: 0, filter: 'blur(10px)', y: -18 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          stagger: prefersReducedMotion ? 0 : 0.06,
          duration: prefersReducedMotion ? 0.01 : 1.1,
          delay: prefersReducedMotion ? 0 : 0.1,
          ease: 'power4.out',
        }
      );
    }, navRef);

    const updateActiveSection = () => {
      const scrollY = window.scrollY || (window.lenis ? window.lenis.scroll : 0);
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // 1. Near top -> HOME
      if (scrollY < 180) {
        setActiveStamp('HOME');
        return;
      }

      // 2. Near bottom of page -> CONTACT
      if (scrollY + viewportHeight >= docHeight - 100) {
        setActiveStamp('CONTACT');
        return;
      }

      const contactEl = document.getElementById('contact');
      if (contactEl) {
        const rect = contactEl.getBoundingClientRect();
        if (rect.top <= viewportHeight * 0.5) {
          setActiveStamp('CONTACT');
          return;
        }
      }

      const workEl = document.getElementById('work');
      if (workEl) {
        const rect = workEl.getBoundingClientRect();
        if (rect.top <= viewportHeight * 0.6) {
          setActiveStamp('ABOUT');
          return;
        }
      }

      setActiveStamp('HOME');
    };

    updateActiveSection();

    if (window.lenis) {
      window.lenis.on('scroll', updateActiveSection);
    }
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });

    return () => {
      ctx.revert();
      if (window.lenis) {
        window.lenis.off('scroll', updateActiveSection);
      }
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [isPreloaded]);

  const handleNavClick = (e, href, label) => {
    e.preventDefault();
    setActiveStamp(label);
    if (href === '#top' || href === '#') {
      if (window.lenis) {
        window.lenis.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      if (window.lenis) {
        window.lenis.scrollTo(target, { duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeColor = 'text-[#F3FF0B]';
  const inactiveColor = isLightSurging ? 'text-black/65 hover:text-black' : 'text-white/60 hover:text-white';

  return (
    <nav
      ref={navRef}
      className="navbar fixed top-0 left-0 right-0 z-50 flex items-start justify-between px-6 md:px-14 py-6 md:py-8 pointer-events-auto"
    >
      {/* Brand Logo */}
      <a
        href="#top"
        onClick={handleLogoClick}
        className="nav-brand flex items-center transition-opacity duration-300 hover:opacity-85 opacity-0 cursor-pointer"
        aria-label="Atelier Home"
      >
        <img
          src="/logo.png"
          alt="Atelier Logo"
          className="nav-logo-img h-6 md:h-7 w-auto object-contain block"
        />
      </a>

      {/* Right-Aligned Vertical Scroll Stamps */}
      <div className="nav-right flex flex-col items-end gap-1 text-right select-none font-['Clash_Grotesk_Variable',sans-serif]">
        {navStamps.map((stamp) => {
          const isActive = activeStamp === stamp.label;
          return (
            <a
              key={stamp.label}
              href={stamp.href}
              onClick={(e) => handleNavClick(e, stamp.href, stamp.label)}
              className={`nav-stamp-item transition-all duration-300 text-xs md:text-[0.85rem] tracking-widest leading-snug block opacity-0 cursor-pointer ${
                isActive
                  ? `${activeColor} font-extrabold opacity-100 translate-x-[-2px]`
                  : `${inactiveColor} hover:opacity-100 font-semibold`
              }`}
            >
              {stamp.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
