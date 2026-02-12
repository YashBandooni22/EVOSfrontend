import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EthicalBusinessSection = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Left content timeline
      gsap.from(".ethics-heading", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      gsap.from(".ethics-text", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 68%",
        },
      });

      gsap.from(".ethics-point", {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
        },
      });

      // Right image reveal
      gsap.from(".ethics-image", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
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
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        {/* Left Content */}
        <div>
          <h3 className="ethics-heading text-xl lg:text-3xl uppercase  text-gray-600 mb-3">
            Ethical Business Practices
          </h3>

          <span className="block w-12 h-[2px] bg-red-500 mb-6" />

          <p className="ethics-text text-gray-700 leading-relaxed mb-8 max-w-xl">
            Integrity and transparency are fundamental to our business operations.
            We adhere to the highest ethical standards and strive to:
          </p>

          <ul className="space-y-6">
            <li className="ethics-point flex gap-3">
              <span className="mt-2 w-3 h-3 rounded-full bg-red-500 flex-shrink-0" />
              <p className="text-gray-800 leading-relaxed">
                Uphold human rights and labor rights throughout our supply chain,
                ensuring fair and safe working conditions for all.
              </p>
            </li>

            <li className="ethics-point flex gap-3">
              <span className="mt-2 w-3 h-3 rounded-full bg-red-500 flex-shrink-0" />
              <p className="text-gray-800 leading-relaxed">
                Combat corruption and bribery in all forms, promoting a culture of
                accountability and integrity.
              </p>
            </li>

            <li className="ethics-point flex gap-3">
              <span className="mt-2 w-3 h-3 rounded-full bg-red-500 flex-shrink-0" />
              <p className="text-gray-800 leading-relaxed">
                Foster diversity, equity, and inclusion within our organization and
                the broader communities we serve.
              </p>
            </li>
          </ul>
        </div>

        {/* Right Image */}
        <div className="ethics-image">
          <img
            src="/award.png" 
            alt="Business Eminence Award"
            className=" shadow-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default EthicalBusinessSection;
