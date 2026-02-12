import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const OurCommitment = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Container fade-in (anchors the section)
      gsap.from(".commitment-card", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      // Heading
      gsap.from(".commitment-heading", {
        y: 18,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 68%",
        },
      });

      // Divider + icons
      gsap.from(".commitment-divider", {
        scaleX: 0,
        opacity: 0,
        transformOrigin: "center",
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 66%",
        },
      });

      // Body text
      gsap.from(".commitment-text", {
        y: 16,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 64%",
        },
      });

      // CTA button (final call-to-action)
      gsap.from(".commitment-cta", {
        y: 14,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 62%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-white py-14 px-6">
      <div className="commitment-card max-w-5xl mx-auto bg-white border border-gray-200 rounded-2xl px-10 py-10 text-center shadow-sm">
        {/* Heading */}
        <h2 className="commitment-heading text-2xl md:text-2xl lg:text-3xl  text-gray-900 mb-6">
          Our Commitment
        </h2>

        {/* Divider + icons */}
        <div className="commitment-divider flex items-center justify-center gap-3 mb-8">
          <span className="block w-16 h-[2px] bg-gray-300" />
          <span className="text-orange-500 text-lg">🧡</span>
          <span className="text-green-500 text-lg">🍃</span>
          <span className="block w-16 h-[2px] bg-gray-300" />
        </div>

        {/* Text */}
        <p className="commitment-text text-gray-700 leading-relaxed max-w-3xl mx-auto mb-10">
          At Evos Buildcon Pvt Ltd, sustainability is at the core of everything we
          do. We recognize the interconnectedness of environmental, social, and
          economic factors, and we are committed to operating in a manner that
          preserves and enhances the well-being of current and future
          generations.
        </p>

        {/* CTA */}
        <button className="commitment-cta inline-flex items-center gap-2 bg-red-500 text-white px-8 py-3 text-sm tracking-wide transition hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400">
          Know More →
        </button>
      </div>
    </section>
  );
};

export default OurCommitment;
