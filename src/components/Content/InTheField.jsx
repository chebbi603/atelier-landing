import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function InTheField({ isPreloaded = false }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Wait for the preloader to clear and the hero's pin to settle — creating
    // ScrollTriggers before that measures against a stale layout, so their
    // start/end positions land wrong and can fire immediately.
    if (!isPreloaded) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = (seconds) => (prefersReducedMotion ? seconds * 0.02 : seconds);

    const ctx = gsap.context(() => {
      // Title items entrance reveal — matches SectionOneGap's title treatment
      gsap.fromTo(
        '.field-title-item',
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

      // Eyebrow & body reveal — matches SectionOneGap's subtext treatment
      gsap.fromTo(
        '.field-reveal-sub',
        { opacity: 0, filter: 'blur(14px)', y: 30 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          duration: t(1.1),
          ease: 'power4.out',
          stagger: t(0.1),
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isPreloaded]);

  return (
    <section
      id="field"
      ref={sectionRef}
      className="section-viewport section-viewport--seamless bg-transparent"
    >
      <div className="w-[70vw] max-w-[calc(100vw-3rem)] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-10 md:gap-14">
        <div className="flex flex-col gap-10 md:gap-14">
          <span className="field-reveal-sub text-xs font-mono uppercase tracking-widest text-[#F3FF0B] block">
            [ 01 // IN THE FIELD ]
          </span>

          <div className="hero-title flex flex-col items-start gap-1 font-['Clash_Grotesk_Variable',Georgia,serif] text-[clamp(2.35rem,8.5vw,3.4rem)] font-medium tracking-[-1px] md:tracking-[-1.5px] uppercase text-white leading-[1.05]">
            <span className="field-title-item block">FORWARD-DEPLOYED.</span>
            <span className="field-title-item block">EMBEDDED IN THE WORK.</span>
          </div>

          <div className="flex flex-col gap-3 md:gap-4 max-w-xl">
            <p className="field-reveal-sub text-white/85 text-sm sm:text-base font-['Nimbus_Sans',sans-serif] tracking-[-0.01em] leading-[1.5] md:leading-[1.6]">
              Atelier brings together four forward-deployed engineers, embedded inside one of the world&rsquo;s most demanding automotive environments.
            </p>

            <p className="field-reveal-sub text-white/70 text-sm sm:text-base font-['Nimbus_Sans',sans-serif] tracking-[-0.01em] leading-[1.5] md:leading-[1.6]">
              Our work was shaped on the ground&mdash;and informed by years of learning within some of the world&rsquo;s most curious academic communities.
            </p>

            <p className="field-reveal-sub text-white/70 text-sm sm:text-base font-['Nimbus_Sans',sans-serif] tracking-[-0.01em] leading-[1.5] md:leading-[1.6]">
              Across engineering, operations, finance, design, people, and racing, we brought applied AI directly to the work.
            </p>
          </div>
        </div>

        <img
          src="/field-illustration.svg"
          alt=""
          aria-hidden="true"
          className="field-illustration field-reveal-sub hidden md:block shrink-0"
        />
      </div>
    </section>
  );
}
