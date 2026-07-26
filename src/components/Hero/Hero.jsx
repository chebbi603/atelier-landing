import React, { useState, useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import DitheringShader from '../DitheringShader';
import Button from '../ui/Button';
import HeroSlashSlideshow from './HeroSlashSlideshow';
import Footer from '../Footer/Footer';

const cyclingPhrases = [
  'From hard problem to working system.',
  'Critical workflows into reliable AI operations.',
];

const statementWords = [
  { text: "WE", highlight: false },
  { text: "TRANSFORM", highlight: false },
  { text: "HEAVY", highlight: false },
  { text: "OPERATIONAL", highlight: false },
  { text: "WORKLOADS", highlight: false },
  { text: "INTO", highlight: false },
  { text: "RELIABLE", highlight: true },
  { text: "AI", highlight: true },
  { text: "SYSTEMS.", highlight: true },
];

export default function Hero({ isPreloaded = false, onHoverChange }) {
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const [isSlashHovered, setIsSlashHovered] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const heroRef = useRef(null);
  const phraseRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const wasScrollActiveRef = useRef(false);
  const phraseTweenRef = useRef(null);

  const handleSlashHoverChange = useCallback((hovered) => {
    setIsSlashHovered(hovered);
  }, []);

  useEffect(() => {
    if (!isPreloaded) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Scales durations & timeline offsets proportionally so reduced-motion users get a
    // near-instant equivalent of the same sequence, rather than altering its structure.
    const t = (seconds) => (prefersReducedMotion ? seconds * 0.02 : seconds);

    const ctx = gsap.context(() => {
      // ─── 1. INITIAL LOAD REVEAL ───
      const loadTl = gsap.timeline({
        defaults: { ease: 'power4.out', duration: t(1.2) },
      });

      // Slash reveal — only animate opacity, CSS handles positioning
      loadTl.fromTo(
        '.hero-center-slash',
        { opacity: 0 },
        { opacity: 0.4, duration: t(1.2), ease: 'power2.out' },
        t(0.1)
      );

      loadTl.fromTo(
        '.hero-title-item',
        { opacity: 0, filter: 'blur(20px)', y: 45, scale: 0.95 },
        { opacity: 1, filter: 'blur(0px)', y: 0, scale: 1, stagger: t(0.12), duration: t(1.3) },
        t(0.2)
      );

      loadTl.fromTo(
        '.hero-icon',
        { rotation: -12, scale: 0.7 },
        { rotation: 0, scale: 1, duration: t(1.3), ease: 'back.out(1.7)' },
        t(0.4)
      );

      loadTl.fromTo(
        '.hero-sub',
        { opacity: 0, filter: 'blur(14px)', y: 30 },
        { opacity: 1, filter: 'blur(0px)', y: 0, duration: t(1.1) },
        t(0.55)
      );

      loadTl.fromTo(
        '.hero-tag',
        { opacity: 0, filter: 'blur(12px)', y: 20 },
        { opacity: 1, filter: 'blur(0px)', y: 0, duration: t(1.0) },
        t(0.7)
      );

      loadTl.fromTo(
        '.hero-cta',
        { opacity: 0, filter: 'blur(12px)', y: 25, scale: 0.92 },
        { opacity: 1, filter: 'blur(0px)', y: 0, scale: 1, duration: t(1.0), ease: 'back.out(1.4)' },
        t(0.85)
      );

      // ─── 2. Scroll-Driven Main Statement & Slash Zoom-Through Timeline ───
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '+=180%',
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          immediateRender: false,
          onUpdate: (self) => {
            // Written every tick without touching React state — DitheringShader reads
            // this ref directly from its own rAF loop, so scrolling never forces a re-render.
            scrollProgressRef.current = self.progress;
            const scrollActive = self.progress > 0.01;
            if (wasScrollActiveRef.current !== scrollActive) {
              wasScrollActiveRef.current = scrollActive;
              setIsScrolling(scrollActive);
              if (scrollActive) setIsSlashHovered(false);
            }
          },
          onLeaveBack: () => {
            wasScrollActiveRef.current = false;
            setIsScrolling(false);
            scrollProgressRef.current = 0;
          },
        },
      });

      // ─── 1. Continuous, Silky-Smooth Slash Zoom ───
      // One uninterrupted acceleration curve from scale 1 to 160 across the entire scroll
      scrollTl.fromTo(
        '.hero-center-slash',
        { scale: 1, xPercent: -50, yPercent: -50, opacity: 0.4 },
        { scale: 160, xPercent: -50, yPercent: -50, opacity: 1, ease: 'power2.in', duration: 1 },
        0
      );

      // Counter-scale border width on .hero-slash-frame so screen border stroke remains a crisp 1px thin at all zoom levels
      scrollTl.fromTo(
        '.hero-slash-frame',
        { borderWidth: '1px', borderColor: 'rgba(255, 255, 255, 0.4)' },
        {
          borderWidth: '0.00625px',
          borderColor: 'rgba(255, 255, 255, 0.1)',
          boxShadow: 'none',
          duration: 1,
          ease: 'power2.in',
        },
        0
      );

      // Phase 1: Initial UI zooms outward & blurs away (0 -> 0.25)
      scrollTl.fromTo(
        '.hero-ui-viewport-wrapper',
        { scale: 1, filter: 'blur(0px)', opacity: 1 },
        {
          scale: 3,
          filter: 'blur(24px)',
          opacity: 0,
          duration: 0.25,
          ease: 'power2.inOut',
        },
        0
      );

      scrollTl.fromTo(
        '.hero-footer',
        { opacity: 1 },
        {
          opacity: 0,
          duration: 0.15,
          ease: 'power1.out',
        },
        0
      );

      // Background shader canvas smoothly scales with depth while WebGL animation stays 100% active
      scrollTl.fromTo(
        'canvas',
        { scale: 1 },
        { scale: 1.1, duration: 0.6, ease: 'power2.inOut' },
        0
      );

      // Phase 2: Razor-Sharp Left-Aligned Flat Line Unmasking (0.18 -> 0.85) (NO BLUR, NO SHADOW)
      scrollTl.fromTo(
        '.hero-statement-wrapper',
        { opacity: 0 },
        { opacity: 1, duration: 0.05 },
        0.18
      );

      scrollTl.fromTo(
        '.statement-line',
        {
          yPercent: 115,
          rotateX: -10,
          opacity: 0,
          transformOrigin: '0% 100%',
        },
        {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.45,
          ease: 'power4.out',
        },
        0.20
      );

      // Statement lines exit cleanly
      scrollTl.to(
        '.statement-line',
        {
          yPercent: -115,
          rotateX: 10,
          opacity: 0,
          transformOrigin: '0% 0%',
          stagger: 0.08,
          duration: 0.3,
          ease: 'power3.in',
        },
        0.62
      );

      scrollTl.to(
        '.hero-statement-viewport-wrapper',
        {
          scale: 1.5,
          opacity: 0,
          duration: 0.22,
          ease: 'power2.in',
        },
        0.65
      );
    }, heroRef);

    // Phrase cycling interval
    const interval = setInterval(() => {
      if (!phraseRef.current) return;

      phraseTweenRef.current = gsap.to(phraseRef.current, {
        opacity: 0,
        filter: 'blur(8px)',
        y: -10,
        duration: t(0.45),
        ease: 'power2.in',
        onComplete: () => {
          setPhraseIndex((prev) => (prev + 1) % cyclingPhrases.length);
          phraseTweenRef.current = gsap.fromTo(
            phraseRef.current,
            { opacity: 0, filter: 'blur(8px)', y: 10 },
            {
              opacity: 1,
              filter: 'blur(0px)',
              y: 0,
              duration: t(0.65),
              ease: 'power3.out',
            }
          );
        },
      });
    }, 4500);

    return () => {
      ctx.revert();
      phraseTweenRef.current?.kill();
      clearInterval(interval);
    };
  }, [isPreloaded]);

  return (
    <section className="hero relative w-full h-screen overflow-hidden" ref={heroRef}>
      <DitheringShader isHovered={isButtonHovered || isSlashHovered} isPreloaded={isPreloaded} scrollProgressRef={scrollProgressRef} />

      {/* Interactive Centerpiece Slash — sits at z-index: 20 (behind UI wrapper) */}
      <HeroSlashSlideshow
        isHovered={isSlashHovered}
        onHoverChange={handleSlashHoverChange}
        isScrolling={isScrolling}
      />

      {/* Hero Statement Viewport Layer — sits at z-index: 30 (same z-index depth as other hero UI elements) */}
      <div className="hero-statement-viewport-wrapper absolute inset-0 w-full h-full z-30 pointer-events-none origin-center [perspective:1200px]">
        <div className="hero-statement-wrapper absolute inset-0 w-full h-full flex items-center justify-start px-6 sm:px-12 md:px-16 lg:px-24 text-left pointer-events-none opacity-0">
          <h2 className="hero-statement-text font-['Clash_Grotesk_Variable',sans-serif] text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-medium tracking-tight uppercase leading-[1.04] max-w-6xl flex flex-col items-start gap-1 sm:gap-2">
            <div className="overflow-hidden py-1">
              <span className="statement-line block will-change-transform text-white">
                WE TRANSFORM HEAVY OPERATIONAL WORKLOADS
              </span>
            </div>
            <div className="overflow-hidden py-1">
              <span className="statement-line block will-change-transform text-[#F3FF0B]">
                INTO RELIABLE AI SYSTEMS.
              </span>
            </div>
          </h2>
        </div>
      </div>

      {/* Full screen wrapper that scales from the exact center of the viewport */}
      <div className="hero-ui-viewport-wrapper absolute inset-0 w-full h-full z-30 pointer-events-none origin-center">
        {/* Hero UI Container — contains layout details */}
        <div className={`hero-blur-target ${isSlashHovered ? 'is-slashed' : ''} absolute bottom-[125px] sm:bottom-28 md:bottom-[calc(var(--space-3xl)+32px)] left-6 right-6 md:left-14 md:right-14 flex flex-col md:flex-row items-start md:items-end justify-between gap-4 md:gap-6 pointer-events-auto`}>
          {/* Left text container (Title + Subtitle + Tag) */}
          <div className="hero-text-container flex flex-col items-start gap-2.5 max-w-[620px]">
            <div className="hero-title flex flex-wrap gap-1 md:gap-0 items-baseline font-['Clash_Grotesk_Variable',Georgia,serif] text-[clamp(2.35rem,8.5vw,3.4rem)] font-medium tracking-[-1px] md:tracking-[-1.5px] uppercase text-white leading-[1.05]">
              <span className="hero-title-item opacity-0">We Put</span>
              <img
                src="./ai icon.svg"
                alt="AI Icon"
                className="hero-icon hero-title-item h-[0.7em] w-auto translate-y-[0.04em] opacity-0 inline-block align-baseline"
              />

              <div className="w-full basis-full h-0" />

              <img
                src="./arrow.svg"
                alt="Arrow Icon"
                className="hero-icon hero-title-item h-[0.7em] w-auto translate-y-[0.04em] pr-1 opacity-0 inline-block align-baseline"
              />
              <span className="hero-title-item opacity-0">Work</span>
            </div>

            <div className="hero-sub-scroll-wrapper">
              <p className="hero-sub text-sm sm:text-base md:text-[clamp(0.95rem,1.4vw,1.1rem)] font-normal text-white/85 leading-[1.5] md:leading-[1.6] tracking-[-0.01em] font-['Nimbus_Sans',sans-serif] opacity-0">
                Atelier works alongside your team to ship AI systems that create measurable operational value.
              </p>
            </div>

            <div className="hero-tag-scroll-wrapper w-full">
              <div className="hero-tag opacity-0 mt-1">
                <span
                  ref={phraseRef}
                  className="text-sm sm:text-base md:text-[clamp(0.95rem,1.4vw,1.1rem)] font-medium text-[#F3FF0B] font-['Nimbus_Sans',sans-serif] tracking-[-0.01em] block select-none"
                >
                  {cyclingPhrases[phraseIndex]}
                </span>
              </div>
            </div>
          </div>

          {/* Right CTA container */}
          <div className="hero-cta-scroll-wrapper w-full sm:w-[260px] self-start md:self-end mt-1.5 md:mt-0">
            <div className="hero-cta flex flex-col gap-2.5 sm:gap-3 w-full opacity-0">
              <div
                className="w-full"
                onMouseEnter={() => {
                  setIsButtonHovered(true);
                  if (onHoverChange) onHoverChange(true);
                }}
                onMouseLeave={() => {
                  setIsButtonHovered(false);
                  if (onHoverChange) onHoverChange(false);
                }}
              >
                <Button href="#" className="w-full">Start a conversation</Button>
              </div>
              <Button href="#" variant="outline" className="w-full">Who are we</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Footer */}
      <Footer isPreloaded={isPreloaded} isHeroFooter={true} />
    </section>
  );
}
