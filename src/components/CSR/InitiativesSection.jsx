import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const InitiativesSection = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const statsRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
        defaults: {
          ease: "power3.out",
        },
      });

      // Heading + subtitle
      tl.from(headingRef.current.children, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
      });

      // Image reveal
      tl.from(
        imageRef.current,
        {
          scale: 1.08,
          opacity: 0,
          duration: 1.2,
        },
        "-=0.4"
      );

      // Right content reveal
      tl.from(
        contentRef.current.children,
        {
          y: 25,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
        },
        "-=0.6"
      );

      // Stats reveal
      tl.from(
        statsRef.current,
        {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.2,
        },
        "-=0.4"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#f7f7f7] py-10 px-6 md:px-16"
    >
      {/* Heading */}
      <div ref={headingRef} className="max-w-7xl mx-auto mb-16">
        <h2 className="text-3xl md:text-3xl  text-[#1f2a44]">
          OUR INITIATIVES IN ACTION
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl">
          Transforming lives through dedicated programs and meaningful impact
        </p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
        {/* Image + stats */}
        <div
          ref={imageRef}
          className="relative overflow-hidden rounded-xl shadow-lg"
        >
          <img
            src="/Vector355.png"
            alt="Community Development"
            className="w-full h-full object-cover"
          />

          <div className="absolute bottom-6 left-6 flex gap-10 text-white">
            <div ref={(el) => (statsRef.current[0] = el)}>
              <h3 className="text-3xl font-bold">10,000+</h3>
              <p className="text-sm opacity-90">Lives Impacted</p>
            </div>
            <div ref={(el) => (statsRef.current[1] = el)}>
              <h3 className="text-3xl font-bold">25+</h3>
              <p className="text-sm opacity-90">Schools Supported</p>
            </div>
          </div>
        </div>

        {/* Right text */}
        <div ref={contentRef}>
          <h3 className="text-2xl font-semibold text-[#1f2a44] mb-4">
            COMMUNITY DEVELOPMENT
          </h3>

          <p className="text-gray-600 mb-6 leading-relaxed">
            Building foundations for brighter tomorrows. We believe that strong
            communities are built on the pillars of education, infrastructure,
            and opportunity.
          </p>

          <ul className="space-y-3">
            {[
              "Infrastructure development in underserved areas",
              "Educational support programs and scholarship funds",
              "Skill development and vocational training centers",
              "Healthcare camps and medical assistance programs",
              "Women empowerment and entrepreneurship initiatives",
            ].map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-gray-700"
              >
                <span className="mt-2 h-2 w-2 bg-red-600 rounded-full" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default InitiativesSection;
