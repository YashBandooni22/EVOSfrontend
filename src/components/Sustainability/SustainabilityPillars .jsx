import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SustainabilityPillars = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Card entrance (system-level reveal)
      gsap.from(".pillar-card", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      // Bullet point stagger inside each card
      gsap.from(".pillar-point", {
        y: 12,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-gray-100 py-10 px-15">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Card 1 */}
        <div className="pillar-card bg-white p-8  rounded-sm shadow-sm">
          <div className="text-red-500 text-2xl mb-4">🍃</div>
          <h3 className="text-lg font-semibold mb-4">
            Environmental Stewardship
          </h3>
          <hr className="mb-6" />
          <ul className="space-y-3 text-gray-700">
            <li className="pillar-point">Green building certifications (LEED, IGBC)</li>
            <li className="pillar-point">Energy-efficient design & renewable energy</li>
            <li className="pillar-point">Waste reduction & recycling programs</li>
            <li className="pillar-point">Water conservation strategies</li>
          </ul>
        </div>

        {/* Card 2 */}
        <div className="pillar-card bg-white p-8 rounded-sm shadow-sm">
          <div className="text-red-500 text-2xl mb-4">♻️</div>
          <h3 className="text-lg font-semibold mb-4">
            Resource Optimization
          </h3>
          <hr className="mb-6" />
          <ul className="space-y-3 text-gray-700">
            <li className="pillar-point">Sustainable material sourcing</li>
            <li className="pillar-point">Low-carbon construction methods</li>
            <li className="pillar-point">Smart building technologies</li>
            <li className="pillar-point">Lifecycle impact assessment</li>
          </ul>
        </div>

        {/* Card 3 */}
        <div className="pillar-card bg-white p-8  rounded-sm shadow-sm">
          <div className="text-red-500 text-2xl mb-4">⚡</div>
          <h3 className="text-lg font-semibold mb-4">
            Climate Action
          </h3>
          <hr className="mb-6" />
          <ul className="space-y-3 text-gray-700">
            <li className="pillar-point">Carbon footprint reduction</li>
            <li className="pillar-point">Climate-resilient infrastructure</li>
            <li className="pillar-point">Net-zero energy targets</li>
            <li className="pillar-point">Environmental monitoring systems</li>
          </ul>
        </div>

        {/* Card 4 */}
        <div className="pillar-card bg-white p-8  rounded-sm shadow-sm">
          <div className="text-red-500 text-2xl mb-4">💧</div>
          <h3 className="text-lg font-semibold mb-4">
            Water Stewardship
          </h3>
          <hr className="mb-6" />
          <ul className="space-y-3 text-gray-700">
            <li className="pillar-point">Rainwater harvesting systems</li>
            <li className="pillar-point">Greywater recycling</li>
            <li className="pillar-point">Efficient plumbing fixtures</li>
            <li className="pillar-point">Landscape water management</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default SustainabilityPillars;
