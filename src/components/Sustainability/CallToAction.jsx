import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CallToAction = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Ensure elements are visible before animation
      gsap.set([".cta-heading", ".cta-divider", ".cta-button"], {
        opacity: 1,
        clearProps: "transform",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true, // prevents re-trigger edge cases
        },
      });

      tl.from(".cta-heading", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      })
        .from(
          ".cta-divider",
          {
            scaleX: 0,
            transformOrigin: "center",
            duration: 0.5,
            ease: "power2.out",
          },
          "-=0.3"
        )
        .from(
          ".cta-button",
          {
            y: 16,
            opacity: 0,
            duration: 0.5,
            stagger: 0.15,
            ease: "power3.out",
          },
          "-=0.2"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-20 px-6 flex justify-center"
    >
      <div className="max-w-4xl w-full text-center">
        {/* Heading */}
        <h2 className="cta-heading text-xl md:text-2xl lg:text-3xl  tracking-wide text-gray-900">
          JOIN US IN BUILDING A SUSTAINABLE FUTURE
        </h2>

        {/* Divider */}
        <div className="flex justify-center mt-6 mb-10">
          <span className="cta-divider block h-[2px] w-16 bg-orange-500" />
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="cta-button bg-red-500 text-white px-10 py-3 text-sm uppercase tracking-wide transition hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400">
            Learn More
          </button>

          <button className="cta-button border border-gray-700 text-gray-800 px-10 py-3 text-sm uppercase tracking-wide transition hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-400">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
