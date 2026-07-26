import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import Button from '../ui/Button';
import Footer from '../Footer/Footer';
import siteConfig from '../../config/siteConfig';

export default function ClosingContact({ onHoverChange, isPreloaded }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Wait for the preloader to clear and the hero's pin to settle — creating
    // ScrollTriggers before that measures against a stale layout, so their
    // start/end positions land wrong and can fire immediately.
    if (!isPreloaded) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = (seconds) => (prefersReducedMotion ? seconds * 0.02 : seconds);

    const ctx = gsap.context(() => {
      // Entrance reveal — identical blur/rise treatment to the hero's own
      // title reveal, just triggered by scroll-into-view instead of load.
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

      // The Atelier wordmark, brought back as a quiet fade — same simple
      // opacity tween the hero uses for its own centerpiece slash on load.
      gsap.fromTo(
        '.closing-slash',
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
    <section id="contact" ref={sectionRef} className="section-viewport bg-transparent min-h-screen">
      {/* The Atelier wordmark, quiet and non-interactive here — an echo of the hero's centerpiece. */}
      <img src="/atelier outline.svg" alt="" aria-hidden="true" className="closing-slash" />

      {/* Bottom-anchored, split left/right — mirrors the hero's own composition exactly. */}
      <div className="absolute z-10 bottom-[125px] sm:bottom-28 md:bottom-[calc(var(--space-3xl)+32px)] left-6 right-6 md:left-14 md:right-14 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
        <h2 className="closing-reveal font-['Clash_Grotesk_Variable',Georgia,serif] text-[clamp(2.35rem,8.5vw,3.4rem)] font-medium tracking-[-1px] md:tracking-[-1.5px] uppercase text-white leading-[1.05] max-w-[620px]">
          HAVE WORK THAT SHOULD NOT BREAK?
        </h2>

        <div
          className="closing-reveal w-full sm:w-[260px]"
          onMouseEnter={() => onHoverChange?.(true)}
          onMouseLeave={() => onHoverChange?.(false)}
        >
          <Button href={siteConfig.contactDestination} className="w-full">
            Let&rsquo;s talk
          </Button>
        </div>
      </div>

      {/* Footer lives inside Contact, exactly like the hero's own footer overlay. */}
      <Footer isPreloaded={isPreloaded} isHeroFooter={true} />
    </section>
  );
}
