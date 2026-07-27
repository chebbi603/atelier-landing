import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import Button from '../ui/Button';
import Footer from '../Footer/Footer';
import siteConfig from '../../config/siteConfig';

export default function ClosingContact({ onHoverChange, isPreloaded }) {
  const sectionRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50, isHovered: false });
  const [isBtnHovered, setIsBtnHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y, isHovered: true });
  };

  const handleMouseLeave = () => {
    setMousePos((prev) => ({ ...prev, isHovered: false }));
  };

  useEffect(() => {
    // Wait for the preloader to clear and the hero's pin to settle — creating
    // ScrollTriggers before that measures against a stale layout, so their
    // start/end positions land wrong and can fire immediately.
    if (!isPreloaded) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = (seconds) => (prefersReducedMotion ? seconds * 0.02 : seconds);

    const ctx = gsap.context(() => {
      // 1. Parallax depth scrub for the background Atelier wordmark
      gsap.fromTo(
        '.closing-slash',
        { yPercent: -62 },
        {
          yPercent: -38,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );

      // 2. Parallax rise scrub for the bottom-anchored content wrapper
      gsap.fromTo(
        '.closing-content-wrapper',
        { y: 55 },
        {
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 95%',
            end: 'bottom bottom',
            scrub: 0.5,
          },
        }
      );

      // 3. Entrance reveal — identical blur/rise treatment to the hero's title reveal
      gsap.fromTo(
        '.closing-reveal',
        { opacity: 0, filter: 'blur(20px)', y: 45, scale: 0.95 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          scale: 1,
          stagger: t(0.12),
          duration: t(1.3),
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // 4. Base wordmark quiet opacity reveal
      gsap.fromTo(
        '.closing-slash-base',
        { opacity: 0 },
        {
          opacity: 0.18,
          duration: t(1.2),
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isPreloaded]);

  return (
    <section
      id="contact"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="section-viewport bg-transparent min-h-screen relative overflow-hidden"
    >
      {/* 1. Quiet background Atelier wordmark with parallax depth */}
      <img src="/atelier outline.svg" alt="" aria-hidden="true" className="closing-slash closing-slash-base" />

      {/* 2. Interactive Cursor Spotlight layer (follows mouse around section) */}
      <img
        src="/atelier outline.svg"
        alt=""
        aria-hidden="true"
        className="closing-slash closing-slash-spotlight"
        style={{
          opacity: mousePos.isHovered && !isBtnHovered ? 0.95 : 0,
          maskImage: `radial-gradient(circle 260px at ${mousePos.x}% ${mousePos.y}%, black 0%, transparent 80%)`,
          WebkitMaskImage: `radial-gradient(circle 260px at ${mousePos.x}% ${mousePos.y}%, black 0%, transparent 80%)`,
          transition: 'opacity 0.35s ease',
          filter: 'drop-shadow(0 0 20px rgba(243, 255, 11, 0.45))',
        }}
      />

      {/* 3. Dedicated Full-Logo Glow layer (smoothly fades in on button hover) */}
      <img
        src="/atelier outline.svg"
        alt=""
        aria-hidden="true"
        className="closing-slash closing-slash-glow"
        style={{
          opacity: isBtnHovered ? 1 : 0,
          transition: 'opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1), filter 0.85s cubic-bezier(0.16, 1, 0.3, 1)',
          filter: 'drop-shadow(0 0 35px rgba(243, 255, 11, 0.75))',
        }}
      />

      {/* Bottom-anchored content wrapper with parallax rise scrub */}
      <div className="closing-content-wrapper absolute z-10 bottom-[125px] sm:bottom-28 md:bottom-[calc(var(--space-3xl)+32px)] left-6 right-6 md:left-14 md:right-14 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
        <h2 className="closing-reveal font-['Clash_Grotesk_Variable',Georgia,serif] text-[clamp(2.35rem,8.5vw,3.4rem)] font-medium tracking-[-1px] md:tracking-[-1.5px] uppercase text-white leading-[1.05] max-w-[620px]">
          HAVE WORK<br />WORTH RETHINKING?
        </h2>

        <div
          className="closing-reveal w-full sm:w-[260px]"
          onMouseEnter={() => {
            setIsBtnHovered(true);
            onHoverChange?.(true);
          }}
          onMouseLeave={() => {
            setIsBtnHovered(false);
            onHoverChange?.(false);
          }}
        >
          <Button href={siteConfig.contactDestination} className="w-full">
            LET&rsquo;S TALK
          </Button>
        </div>
      </div>

      {/* Footer lives inside Contact, exactly like the hero's own footer overlay. */}
      <Footer isPreloaded={isPreloaded} isHeroFooter={true} />
    </section>
  );
}
