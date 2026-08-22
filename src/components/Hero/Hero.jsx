import React, { useState, useRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import Button from "../ui/Button";
import HeroSlashSlideshow from "./HeroSlashSlideshow";
import Footer from "../Footer/Footer";
import siteConfig from "../../config/siteConfig";

export default function Hero({
  isPreloaded = false,
  onHoverChange,
  scrollProgressRef,
}) {
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const [isSlashHovered, setIsSlashHovered] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const heroRef = useRef(null);
  const wasScrollActiveRef = useRef(false);

  const handleSlashHoverChange = useCallback((hovered) => {
    setIsSlashHovered(hovered);
  }, []);

  // Combine both hover sources into the single signal the shared atmosphere
  // shader (now mounted in App) reacts to.
  useEffect(() => {
    onHoverChange?.(isButtonHovered || isSlashHovered);
  }, [isButtonHovered, isSlashHovered, onHoverChange]);

  useEffect(() => {
    if (!isPreloaded) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const t = (seconds) => (prefersReducedMotion ? seconds * 0.02 : seconds);

    const ctx = gsap.context(() => {
      // ─── 1. INITIAL LOAD REVEAL ───
      const loadTl = gsap.timeline({
        defaults: { ease: "power4.out", duration: t(1.2) },
      });

      loadTl.fromTo(
        ".hero-center-slash",
        { opacity: 0 },
        { opacity: 0.4, duration: t(1.2), ease: "power2.out" },
        t(0.1),
      );

      loadTl.fromTo(
        ".hero-title-item",
        { opacity: 0, filter: "blur(20px)", y: 45, scale: 0.95 },
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          scale: 1,
          stagger: t(0.12),
          duration: t(1.3),
        },
        t(0.2),
      );

      loadTl.fromTo(
        ".hero-icon",
        { rotation: -12, scale: 0.7 },
        { rotation: 0, scale: 1, duration: t(1.3), ease: "back.out(1.7)" },
        t(0.4),
      );

      loadTl.fromTo(
        ".hero-sub",
        { opacity: 0, filter: "blur(14px)", y: 30 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: t(1.1) },
        t(0.55),
      );

      loadTl.fromTo(
        ".hero-tag",
        { opacity: 0, filter: "blur(12px)", y: 20 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: t(1.0) },
        t(0.7),
      );

      loadTl.fromTo(
        ".hero-cta",
        { opacity: 0, filter: "blur(12px)", y: 25, scale: 0.92 },
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          scale: 1,
          duration: t(1.0),
          ease: "back.out(1.4)",
        },
        t(0.85),
      );

      // ─── 2. Scroll-Driven Slash Zoom-Through Timeline ───
      // Short and decisive: the transition resolves quickly so the sections
      // below become visible almost as soon as scrolling begins.
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=60%",
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          immediateRender: false,
          onUpdate: (self) => {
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

      scrollTl.fromTo(
        ".hero-center-slash",
        { scale: 1, xPercent: -50, yPercent: -50, opacity: 0.4 },
        {
          scale: 160,
          xPercent: -50,
          yPercent: -50,
          opacity: 1,
          ease: "power2.in",
          duration: 1,
        },
        0,
      );

      scrollTl.fromTo(
        ".hero-slash-frame",
        { borderWidth: "1px", borderColor: "rgba(255, 255, 255, 0.4)" },
        {
          borderWidth: "0.00625px",
          borderColor: "rgba(255, 255, 255, 0.1)",
          boxShadow: "none",
          duration: 1,
          ease: "power2.in",
        },
        0,
      );

      scrollTl.fromTo(
        ".hero-ui-viewport-wrapper",
        { scale: 1, filter: "blur(0px)", opacity: 1 },
        {
          scale: 3,
          filter: "blur(24px)",
          opacity: 0,
          duration: 0.25,
          ease: "power2.inOut",
        },
        0,
      );

      scrollTl.fromTo(
        ".hero-footer",
        { opacity: 1 },
        {
          opacity: 0,
          duration: 0.15,
          ease: "power1.out",
        },
        0,
      );
    }, heroRef);

    return () => {
      ctx.revert();
    };
  }, [isPreloaded]);

  return (
    <section
      className="hero relative w-full h-screen overflow-hidden"
      ref={heroRef}
      id="top"
    >
      {/* Interactive Centerpiece Slash */}
      <HeroSlashSlideshow
        isHovered={isSlashHovered}
        onHoverChange={handleSlashHoverChange}
        isScrolling={isScrolling}
      />

      {/* Full screen wrapper */}
      <div className="hero-ui-viewport-wrapper absolute inset-0 w-full h-full z-30 pointer-events-none origin-center">
        {/* Hero UI Container */}
        <div
          className={`hero-blur-target ${isSlashHovered ? "is-slashed" : ""} absolute bottom-[125px] sm:bottom-28 md:bottom-[calc(var(--space-3xl)+32px)] left-6 right-6 md:left-14 md:right-14 flex flex-col md:flex-row items-start md:items-end justify-between gap-4 md:gap-6 pointer-events-auto`}
        >
          {/* Left text container */}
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
              <span className="hero-title-item opacity-0">To Work.</span>
            </div>

            <div className="hero-sub-scroll-wrapper">
              <p className="hero-sub text-sm sm:text-base md:text-[clamp(0.95rem,1.4vw,1.1rem)] font-normal text-white/85 leading-[1.5] md:leading-[1.6] tracking-[-0.01em] font-['Nimbus_Sans',sans-serif] opacity-0">
                AI-native venture building for entrepreneurs validating,
                building, and launching what comes next.
              </p>
            </div>

            <div className="hero-tag-scroll-wrapper w-full">
              <div className="hero-tag opacity-0 mt-1">
                <span className="text-sm sm:text-base md:text-[clamp(0.95rem,1.4vw,1.1rem)] font-medium text-[#F3FF0B] font-['Nimbus_Sans',sans-serif] tracking-[-0.01em] block select-none">
                  BUILT IN THE FIELD & CLOSE TO THE WORK.
                </span>
              </div>
            </div>
          </div>

          {/* Right CTA container */}
          <div className="hero-cta-scroll-wrapper w-full sm:w-[260px] self-start md:self-end mt-1.5 md:mt-0">
            <div className="hero-cta flex flex-col gap-2.5 sm:gap-3 w-full opacity-0">
              <div
                className="w-full"
                onMouseEnter={() => setIsButtonHovered(true)}
                onMouseLeave={() => setIsButtonHovered(false)}
              >
                <Button href={siteConfig.contactDestination} className="w-full">
                  START A CONVERSATION
                </Button>
              </div>
              <Button href="#approach" variant="outline" className="w-full">
                HOW WE WORK
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Footer */}
      <Footer isPreloaded={isPreloaded} isHeroFooter={true} />
    </section>
  );
}
