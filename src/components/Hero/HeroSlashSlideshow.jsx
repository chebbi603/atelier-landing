import React, { useState, useEffect, memo } from 'react';
import siteConfig from '../../config/siteConfig';

const slideImages = [
  './slides/slide-1.png',
  './slides/slide-2.png',
  './slides/slide-3.png',
];

export default memo(function HeroSlashSlideshow({
  isHovered,
  onHoverChange,
  isScrolling = false,
}) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideImages.length);
    }, 3800);

    return () => clearInterval(timer);
  }, []);

  const handleMouseEnter = () => {
    if (!isScrolling) onHoverChange?.(true);
  };

  const handleMouseLeave = () => {
    onHoverChange?.(false);
  };

  return (
    <a
      href={siteConfig.contactDestination}
      className={`hero-slash-container hero-center-slash ${isHovered && !isScrolling ? 'is-hovered' : ''} ${isScrolling ? 'is-scroll-active' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ pointerEvents: isScrolling ? 'none' : 'auto' }}
      aria-label="Start a conversation via email"
    >
      <div className="hero-slash-frame">
        {/* Counter-skewed container for upright picture rendering */}
        <div className="hero-slash-inner">
          {slideImages.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`Slide ${index + 1}`}
              className={`hero-slash-slide ${index === activeSlide ? 'active' : ''}`}
            />
          ))}
          <div className="hero-slash-overlay" />
        </div>
      </div>
      <span className="hero-slash-connector" aria-hidden="true" />
      <span className="hero-slash-hint">
        <span className="hero-slash-hint-dot" aria-hidden="true" />
        Say hello
      </span>
    </a>
  );
});
