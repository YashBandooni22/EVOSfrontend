import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const DoleriumTrust = () => {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const contentRef = useRef(null);
  const buttonRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 75%",
        },
      });

      // Card enters as a calm presence
      tl.from(cardRef.current, {
        opacity: 0,
        y: 24,
        duration: 0.8,
        ease: "power2.out",
      });

      // Content fades in sequentially (center-focused)
      tl.from(
        contentRef.current.children,
        {
          opacity: 0,
          y: 12,
          duration: 0.5,
          ease: "power2.out",
          stagger: 0.12,
        },
        "-=0.4"
      );

      // CTA feels inviting, not aggressive
      tl.from(
        buttonRef.current,
        {
          opacity: 0,
          scale: 0.95,
          duration: 0.4,
          ease: "power2.out",
        },
        "-=0.2"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#fff9e9] px-15 py-10 flex justify-center"
    >
      <div
        ref={cardRef}
        className="bg-white rounded-xl shadow-sm max-w-7xl w-full px-16 py-16 text-center"
      >
        <div ref={contentRef} className="space-y-6">
          {/* Monogram */}
          <span className="inline-block bg-[#fff2cc] text-orange-700 px-6 py-2 rounded-sm text-lg font-serif">
            DT
          </span>

          {/* Title */}
          <h2 className="text-4xl  text-gray-900">
            Dolerium Trust
          </h2>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3">
            <span className="w-10 h-px bg-yellow-400" />
            <span className="text-orange-500">❤︎ ⊘</span>
            <span className="w-10 h-px bg-yellow-400" />
          </div>

          {/* Subheading */}
          <h3 className="text-xl text-gray-700">
            Spreading Love Through Community Betterment
          </h3>

          {/* Description */}
          <p className="max-w-2xl mx-auto text-gray-600 leading-relaxed">
            Dolerium Trust is our dedicated foundation committed to creating
            sustainable social impact. Through carefully curated programs in
            education, healthcare, environmental conservation, and community
            development, we touch lives and build lasting legacies of hope and
            empowerment.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-12" ref={buttonRef}>
          <button className="bg-red-600 text-white px-6 py-2 text-sm inline-flex items-center gap-2 hover:bg-red-700 transition-colors">
            Know More →
          </button>
        </div>
      </div>
    </section>
  );
};

export default DoleriumTrust;
