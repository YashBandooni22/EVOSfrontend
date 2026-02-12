import React, { useLayoutEffect, useRef, useState } from "react";
import { FiMapPin } from "react-icons/fi";
import gsap from "gsap";

const HeroSection = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const overlayRef = useRef(null);
  const contentRef = useRef(null);

  const [imageLoaded, setImageLoaded] = useState(false);

  useLayoutEffect(() => {
    if (!imageLoaded) return;

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        // Accessibility fallback
        gsap.set(imageRef.current, {
          filter: "none",
          scale: 1,
        });
        return;
      }

      // 🔹 Initial visual state (white / sketch-like)
      gsap.set(imageRef.current, {
        filter: "grayscale(100%) brightness(1.25) contrast(0.75)",
        scale: 1.06,
      });

      gsap.set(contentRef.current, {
        opacity: 0,
        y: 24,
      });

      // 🔹 Overlay reveal (sets mood + readability)
      gsap.fromTo(
        overlayRef.current,
        {
          scaleY: 0,
          transformOrigin: "top",
        },
        {
          scaleY: 1,
          duration: 1.1,
          ease: "power2.out",
        }
      );

      // 🔹 Image color & depth reveal (THE KEY EFFECT)
      gsap.to(imageRef.current, {
        filter: "grayscale(0%) brightness(1) contrast(1)",
        scale: 1,
        duration: 1.8,
        ease: "power3.out",
        delay: 0.2,
      });

      // 🔹 Content entrance (delayed, subtle, premium)
      gsap.to(contentRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power2.out",
        delay: 0.8,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [imageLoaded]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[90vh] overflow-hidden"
    >
      {/* Background Image */}
      <img
        ref={imageRef}
        src="/Container.png"
        alt="Skyline Residency"
        onLoad={() => setImageLoaded(true)}
        className="absolute inset-0 w-full h-full object-cover z-0 will-change-transform"
      />

      {/* Animated Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-black/45 z-10 origin-top"
      />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto h-full px-6 md:px-14 flex items-end pb-24">
        <div ref={contentRef} className="max-w-xl">
          <h1 className="text-white text-4xl md:text-5xl font-light leading-tight">
            Skyline Residency
          </h1>

          <div className="flex items-center gap-2 mt-4 text-white/90 text-sm">
            <FiMapPin className="text-lg" />
            <span>Downtown Business District, Mumbai</span>
          </div>

          <div className="flex flex-wrap gap-3 mt-6">
            <span className="px-4 py-1 text-xs text-white bg-white/20 backdrop-blur rounded-full">
              Ready to Move
            </span>
            <span className="px-4 py-1 text-xs text-white bg-white/20 backdrop-blur rounded-full">
              RERA Approved
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
