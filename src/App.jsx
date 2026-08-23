import { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Analytics } from '@vercel/analytics/react';
import Preloader from './components/Preloader/Preloader';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import DitheringShader from './components/DitheringShader';
import SectionOneGap from './components/Content/SectionOneGap';
import InTheField from './components/Content/InTheField';
import ClosingContact from './components/Content/ClosingContact';
import './styles/index.css';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isPreloaded, setIsPreloaded] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const [lenisInstance, setLenisInstance] = useState(null);
  // Shared atmosphere state: one WebGL canvas behind the whole page, driven by
  // every scene's own scroll progress so the hero's haze/grain reads as one
  // continuous material rather than a per-section background swap.
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    // Initialize Lenis Smooth Scroll with custom cubic-bezier easing
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.stop(); // Lock scroll initially during preloading
    window.lenis = lenis;
    setLenisInstance(lenis);

    lenis.on('scroll', ScrollTrigger.update);

    const updateTicker = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // Layout can shift after initial mount — refresh to resync.
    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);

    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => ScrollTrigger.refresh(), 200);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      gsap.ticker.remove(updateTicker);
      window.removeEventListener('load', handleLoad);
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (isPreloaded && lenisInstance) {
      lenisInstance.start(); // Unlock scroll once preloader is complete
    }
  }, [isPreloaded, lenisInstance]);

  useEffect(() => {
    if (!isPreloaded) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      scrollProgressRef.current = 0.4;
      return;
    }

    // Single continuous atmosphere curve for the whole below-hero page —
    // one ScrollTrigger instead of one per section, picking up right where
    // Hero's own pin leaves off (1.0) and easing back open toward Closing.
    const trigger = ScrollTrigger.create({
      trigger: '#field',
      start: 'top top',
      endTrigger: '#contact',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (self) => {
        scrollProgressRef.current = gsap.utils.interpolate(1.0, 0.2, self.progress);
      },
    });

    return () => trigger.kill();
  }, [isPreloaded]);

  const handlePreloaderComplete = () => {
    setIsPreloaded(true);
    setTimeout(() => {
      setShowPreloader(false);
    }, 1200);
  };

  return (
    <div className="page bg-[hsl(198, 66%, 7%)] text-white selection:bg-[#F3FF0B] selection:text-black">
      {/* Shared atmosphere layer: fixed full-page, sits behind every section */}
      <div className="atmosphere-layer fixed inset-0 z-0 pointer-events-none">
        <DitheringShader
          isHovered={isButtonHovered}
          isPreloaded={isPreloaded}
          scrollProgressRef={scrollProgressRef}
        />
      </div>

      {showPreloader && <Preloader onComplete={handlePreloaderComplete} />}
      <Navbar isPreloaded={isPreloaded} isLightSurging={isButtonHovered} />
      <Hero
        isPreloaded={isPreloaded}
        onHoverChange={setIsButtonHovered}
        scrollProgressRef={scrollProgressRef}
      />

      {/* Restructured Below-Hero Architecture — all share the atmosphere layer above */}
      <InTheField isPreloaded={isPreloaded} />
      <SectionOneGap isPreloaded={isPreloaded} />
      <ClosingContact onHoverChange={setIsButtonHovered} isPreloaded={isPreloaded} />
      <Analytics />
    </div>
  );
}
