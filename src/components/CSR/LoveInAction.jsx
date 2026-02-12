import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LoveInAction = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const headingRef = useRef(null);
  const contentRef = useRef(null);
  const quoteRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      /**
       * IMAGE SCROLL-LIFT
       * -----------------
       * Image starts lower & right
       * Scroll lifts it up & left
       * Red box remains partially visible
       */
      gsap.fromTo(
        imageRef.current,
        {
          x: 32,
          y: 32,
        },
        {
          x: 0,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 30%",
            scrub: true,
          },
        }
      );

      /**
       * CONTENT ENTRANCE
       * Subtle, non-scrubbed for readability
       */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      tl.from(headingRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: "power2.out",
      })
        .from(
          contentRef.current.children,
          {
            opacity: 0,
            y: 16,
            duration: 0.5,
            ease: "power2.out",
            stagger: 0.1,
          },
          "-=0.3"
        )
        .from(
          quoteRef.current,
          {
            opacity: 0,
            y: 12,
            duration: 0.5,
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
      className="px-15 py-10 bg-[#f7f6f4]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
        {/* IMAGE COLUMN */}
        <div className="relative">
          {/* Image */}
          <img
            ref={imageRef}
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
            alt="Volunteers"
            className="relative z-10 w-full h-[90vh] object-cover will-change-transform"
          />

          {/* Red accent box (static foundation) */}
          <div className="absolute bottom-0 right-0 w-16 h-16 bg-red-600 z-0" />
        </div>

        {/* CONTENT COLUMN */}
        <div>
          <div ref={headingRef}>
            <div className="flex items-center gap-4 mb-4">
              <span className="w-1 h-10 bg-yellow-500" />
              <h2 className="text-3xl  tracking-wide text-gray-900">
                LOVE IN ACTION
              </h2>
            </div>

            <h3 className="text-xl text-gray-700 mb-6">
              Evos Buildcon's Love-Spreading Initiatives
            </h3>
          </div>

          <div
            ref={contentRef}
            className="space-y-6 text-gray-600 leading-relaxed"
          >
            <p>
              At Evos Buildcon, we believe that true success is measured not just
              by the structures we build, but by the lives we touch and the
              communities we empower.
            </p>

            <p>
              From providing quality education to underprivileged children, to
              ensuring healthcare reaches the remotest corners, from planting
              trees for a greener tomorrow to empowering women with skills and
              opportunities — every initiative is a testament to our belief in
              giving back.
            </p>

            <p>
              We don't just contribute; we connect. We don't just support; we
              stand alongside.
            </p>
          </div>

          <blockquote
            ref={quoteRef}
            className="mt-10 pt-6 border-t border-yellow-400 text-sm text-orange-600 uppercase tracking-wide"
          >
            “Together, we're not just building homes. We're building hope,
            dignity, and a brighter future for all.”
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default LoveInAction;
