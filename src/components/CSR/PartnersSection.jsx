import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PartnersSection = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
        defaults: {
          ease: "power3.out",
        },
      });

      // Heading animation
      tl.from(headingRef.current.children, {
        y: 25,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
      });

      // Partner cards animation
      tl.from(
        cardsRef.current,
        {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
        },
        "-=0.4"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-10 px-16 md:px-16"
    >
      {/* Heading */}
      <div
        ref={headingRef}
        className="text-center max-w-3xl mx-auto mb-14"
      >
        <h2 className="text-3xl md:text-3xl text-[#1f2a44]">
          PARTNERSHIPS & COLLABORATIONS
        </h2>
        <p className="mt-4 text-lg text-gray-600">
          Together, we amplify impact.
        </p>
      </div>

      {/* Partners */}
      <div className="max-w-7xl mx-auto flex justify-center gap-8 overflow-hidden">
        {["P2", "P3", "P4", "P5", "P6"].map((partner, index) => (
          <div
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className="min-w-[200px] h-[140px] border border-gray-200 rounded-lg flex flex-col items-center justify-center text-center bg-white shadow-sm"
          >
            <h3 className="text-3xl font-medium text-gray-400">
              {partner}
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Partner {index + 2}
            </p>
          </div>
        ))}
      </div>

      {/* Footer text */}
      <p className="mt-14 text-center text-gray-600 max-w-4xl mx-auto">
        Working with leading organizations to create meaningful change in
        communities worldwide
      </p>
    </section>
  );
};

export default PartnersSection;
