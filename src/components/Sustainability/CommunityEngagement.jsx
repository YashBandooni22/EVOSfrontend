import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CommunityEngagement = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Image reveal (sets emotional context first)
      gsap.from(".community-image", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      // Heading
      gsap.from(".community-heading", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 68%",
        },
      });

      // Description
      gsap.from(".community-text", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 66%",
        },
      });

      // Feature rows (staggered for scanability)
      gsap.from(".community-item", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 64%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-10 px-15"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Image */}
        <div className="community-image">
          <img
            src="/CommunityEngagement (1).png" // replace with actual image path
            alt="Community engagement"
            className="w-full h-auto shadow-xl"
          />
        </div>

        {/* Right Content */}
        <div>
          <h3 className="community-heading text-3xl uppercase tracking-widest text-gray-600 mb-2">
            Community <br />Engagement
          </h3>

          <span className="block w-12 h-[2px] bg-red-500 mb-6" />

          <p className="community-text text-gray-700 leading-relaxed mb-10 max-w-xl">
            Building more than structures—we build lasting relationships with
            the communities we serve. Our approach centers on genuine
            collaboration, ensuring that every project enriches the lives of
            those who call it home.
          </p>

          <div className="space-y-6">
            <div className="community-item flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center border rounded-md">
                {/* icon placeholder */}
                <span className="text-red-500 text-lg">🤝</span>
              </div>
              <p className="text-gray-800">
                Collaboration with local stakeholders
              </p>
            </div>

            <div className="community-item flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center border rounded-md">
                <span className="text-red-500 text-lg">🌍</span>
              </div>
              <p className="text-gray-800">
                Inclusive & equitable development
              </p>
            </div>

            <div className="community-item flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center border rounded-md">
                <span className="text-red-500 text-lg">🏢</span>
              </div>
              <p className="text-gray-800">
                Local business support & employment
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityEngagement;
