import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const LegacyHero = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const descRef = useRef(null);
  const statsRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Heading
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        }
      );

      // Description
      gsap.fromTo(
        descRef.current,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          delay: 0.15,
        }
      );

      // Stats (staggered)
      gsap.fromTo(
        statsRef.current,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.35,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full h-[450px] flex bg-[#F0F0F0]"
    >
      {/* Left Image Section */}
      <div className="w-[50%] h-full">
        <img
          src="/Rectangle 647.png"
          alt="City skyline with modern tower"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Content Section */}
      <div className="w-[50%] h-full flex items-center">
        <div className="px-20 w-full">
          {/* Heading */}
          <h1
            ref={headingRef}
            className="text-[#E53935] text-2xl leading-[1.2] font-normal uppercase mb-3"
          >
            Legacy Reimagined, Life Redefined.
          </h1>

          {/* Description */}
          <p
            ref={descRef}
            className="text-gray-900 text-sm font-normal leading-[22px] max-w-[340px] mb-5"
          >
            The proposed revamp of Evas Buildcon’s official website aims to
            position the brand as a premium, future-ready real estate developer
            from Odisha with a strong digital identity comparable to national
            leaders like Sobha Realty.
          </p>

          <div className="relative grid grid-cols-2 text-[#8E8E8E]">
            {/* Vertical dotted line */}
            <div className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-px 
              bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_6px,#000_6px,#000_12px)]" />

            {/* Horizontal dotted line */}
            <div className="pointer-events-none absolute left-0 right-0 top-1/2 h-px 
              bg-[repeating-linear-gradient(to_right,transparent_0px,transparent_6px,#000_6px,#000_12px)]" />

            {/* Item 1 */}
            <div
              ref={(el) => (statsRef.current[0] = el)}
              className="pl-10 pb-4"
            >
              <p className="text-2xl text-black mb-2">40,000 CR+</p>
              <p className="text-md leading-[22px]">
                Development <br /> Revenue Potential
              </p>
            </div>

            {/* Item 2 */}
            <div
              ref={(el) => (statsRef.current[1] = el)}
              className="pl-4 pb-4"
            >
              <p className="text-2xl text-black mb-2">150</p>
              <p className="text-md leading-[22px]">
                Countries & <br /> Territories
              </p>
            </div>

            {/* Item 3 */}
            <div
              ref={(el) => (statsRef.current[2] = el)}
              className="pl-10 pt-4"
            >
              <p className="text-2xl text-black mb-2">5,500+</p>
              <p className="text-md leading-[22px]">
                Home Sold
              </p>
            </div>

            {/* Item 4 */}
            <div
              ref={(el) => (statsRef.current[3] = el)}
              className="pl-4 pt-4"
            >
              <p className="text-2xl text-black mb-2">8</p>
              <p className="text-md leading-[22px]">
                Tower Ahead of <br /> RERA Timeline
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegacyHero;
