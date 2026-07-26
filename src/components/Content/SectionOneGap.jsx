import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'SEE THE WORK.',
    desc: 'We embed with the people doing it and find where time, attention, and decisions get lost.',
  },
  {
    step: '02',
    title: 'DESIGN THE LOOP.',
    desc: 'We decide what people should do, what AI should do, and how the two work together.',
  },
  {
    step: '03',
    title: 'PUT IT TO USE.',
    desc: 'We build the smallest useful tool, test it in the real setting, and improve it through use.',
  },
];

export default function SectionOneGap({ isPreloaded = false }) {
  const sectionRef = useRef(null);
  const unstableRef = useRef(null);
  const resolvedWordRef = useRef(null);

  useEffect(() => {
    // Wait for the preloader to clear and the hero's pin to settle — creating
    // ScrollTriggers before that measures against a stale layout, so their
    // start/end positions land wrong and can fire immediately.
    if (!isPreloaded) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = (seconds) => (prefersReducedMotion ? seconds * 0.02 : seconds);

    if (prefersReducedMotion) {
      if (unstableRef.current) {
        unstableRef.current.style.opacity = '0.15';
        unstableRef.current.style.filter = 'blur(12px)';
      }
      if (resolvedWordRef.current) resolvedWordRef.current.style.color = '#F3FF0B';
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Title items entrance reveal — EXACT MATCH to Hero section speed & effect
      gsap.fromTo(
        '.gap-title-item',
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

      // 2. Subtext & Section elements reveal — EXACT MATCH to Hero subtext animation
      gsap.fromTo(
        '.gap-reveal-sub',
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

      // 3. Workflow numbered steps stagger reveal
      gsap.fromTo(
        '.gap-workflow-item',
        { opacity: 0, filter: 'blur(12px)', y: 35 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          duration: t(1.0),
          stagger: t(0.15),
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#approach',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'top 30%',
          scrub: 0.6,
        },
      });

      // Starts sharp and fully legible, then dissolves into blur on scroll
      tl.fromTo(
        unstableRef.current,
        { opacity: 1, filter: 'blur(0px)' },
        { opacity: 0.15, filter: 'blur(4px)', ease: 'none' },
        0
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isPreloaded]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="section-viewport section-viewport--seamless bg-transparent"
    >
      <div className="w-[70vw] max-w-[calc(100vw-3rem)] mx-auto flex flex-col gap-10 md:gap-14">
        <span className="gap-reveal-sub text-xs font-mono uppercase tracking-widest text-[#F3FF0B] block">
          [ 01 // ON THE GROUND ]
        </span>

        <div className="hero-title flex flex-col items-start gap-1 font-['Clash_Grotesk_Variable',Georgia,serif] text-[clamp(2.35rem,8.5vw,3.4rem)] font-medium tracking-[-1px] md:tracking-[-1.5px] uppercase text-white leading-[1.05]">
          <span ref={unstableRef} className="gap-title-item gap-phrase-unstable block">
            THE BRIEF IS NOT THE WORK.
          </span>
          <span className="gap-title-item gap-phrase-resolved block">
            THE WORK <span ref={resolvedWordRef} className="gap-word-tomorrow">SHOWS THE WAY.</span>
          </span>
        </div>

        <p className="gap-reveal-sub text-white/85 text-sm sm:text-base font-['Nimbus_Sans',sans-serif] tracking-[-0.01em] leading-[1.5] md:leading-[1.6] max-w-xl">
          We look past the request to find the workaround, the friction, and what needs to change.
        </p>

        <div id="approach" className="pt-6 md:pt-10">
          <h2 className="gap-reveal-sub text-xl sm:text-2xl md:text-3xl font-medium tracking-tight uppercase leading-[1.05] text-white font-['Clash_Grotesk_Variable',sans-serif] mb-8 md:mb-10">
            OBSERVE. BUILD. RESHAPE.
          </h2>

          <div className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="gap-workflow-item py-8 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:bg-white/[0.02] hover:pl-4 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-baseline gap-6 md:gap-8">
                  <span className="text-2xl md:text-3xl font-mono font-medium text-[#F3FF0B] group-hover:scale-110 transition-transform duration-300">
                    {item.step}
                  </span>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-white group-hover:text-[#F3FF0B] transition-colors font-['Clash_Grotesk_Variable',sans-serif]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-white/70 max-w-md text-sm md:text-base font-['Nimbus_Sans',sans-serif] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
