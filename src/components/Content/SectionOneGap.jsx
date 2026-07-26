import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

// A minimal Gantt-style read of the process: one row per step, each bar
// starting where the previous one is finishing, ending in the durable,
// "held" state.
const STEPS = [
  { text: 'Find the point of failure.', start: 0, width: 46 },
  { text: 'Build the right thing.', start: 34, width: 50 },
  { text: 'Make it hold.', start: 66, width: 34 },
];

export default function SectionOneGap({ isPreloaded = false }) {
  const sectionRef = useRef(null);
  const unstableRef = useRef(null);
  const resolvedWordRef = useRef(null);
  const barRefs = useRef([]);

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
      barRefs.current.forEach((el, i) => el && (el.style.width = `${STEPS[i].width}%`));
      return;
    }

    const ctx = gsap.context(() => {
      // Entrance reveal — identical blur/rise treatment to the hero's own
      // title reveal, just triggered by scroll-into-view instead of load.
      gsap.fromTo(
        '.gap-reveal',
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

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'bottom 60%',
          scrub: 0.6,
        },
      });

      // "NOT AN AI DEMO." starts sharp and fully legible, then dissolves into
      // blur as the resolved phrase takes over — a rejection, not a resolve.
      tl.fromTo(
        unstableRef.current,
        { opacity: 1, filter: 'blur(0px)' },
        { opacity: 0.15, filter: 'blur(14px)', ease: 'none' },
        0
      );

      // The resolved phrase's final word scrubs to lime as the system state settles in.
      tl.fromTo(
        resolvedWordRef.current,
        { color: '#ffffff' },
        { color: '#F3FF0B', ease: 'none' },
        0.35
      );

      // The Gantt timeline draws in once the section is in view.
      gsap.fromTo(
        barRefs.current,
        { width: '0%' },
        {
          width: (i) => `${STEPS[i].width}%`,
          duration: 0.6,
          ease: 'power2.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: '.gantt-rows',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isPreloaded]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="section-viewport section-viewport--seamless bg-transparent px-6 md:px-14"
    >
      <div className="max-w-6xl mx-auto w-full flex flex-col gap-10 md:gap-14">
        <span className="gap-reveal text-xs font-mono uppercase tracking-widest text-[#F3FF0B] block">
          [ 01 // ATELIER ]
        </span>

        <div>
          <span ref={unstableRef} className="title-gap-word gap-phrase-unstable block">
            NOT AN AI DEMO.
          </span>
          <span className="gap-reveal title-gap-word gap-phrase-resolved block mt-2">A SYSTEM PEOPLE</span>
          <span className="gap-reveal title-gap-word gap-phrase-resolved block">
            CAN USE <span ref={resolvedWordRef}>TOMORROW.</span>
          </span>
        </div>

        <p className="gap-reveal text-white/70 text-base sm:text-lg md:text-xl font-['Nimbus_Sans',sans-serif] tracking-tight max-w-xl">
          Built around real people, real tools, and the decisions that make work move.
        </p>

        <div id="approach" className="gap-reveal pt-6 md:pt-10">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight uppercase leading-[1.05] text-white font-['Clash_Grotesk_Variable',sans-serif] mb-10 md:mb-12">
            WE STAY WITH IT.
          </h2>

          <div className="gantt-rows">
            {STEPS.map((step, i) => {
              const isFinal = i === STEPS.length - 1;
              return (
                <div key={step.text} className="gantt-row">
                  <p className={`gantt-label ${isFinal ? 'is-final' : ''}`}>{step.text}</p>
                  <div className="gantt-track-col">
                    <div className="gantt-track" />
                    <div
                      ref={(el) => (barRefs.current[i] = el)}
                      className={`gantt-bar ${isFinal ? 'is-final' : ''}`}
                      style={{ left: `${step.start}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
