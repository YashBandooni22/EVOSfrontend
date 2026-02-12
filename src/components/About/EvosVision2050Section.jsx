import React, { useLayoutEffect, useRef } from "react";
import { FiHelpCircle } from "react-icons/fi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EvosVision2050Section = () => {
  const points = [
    "By 2050, EVOS Group will become the most reliable company in the world.",
    "By 2050, EVOS Group will be within top 100 companies in the world in terms of quality products, services & also as per net worth.",
    "By 2050, all the top newspapers like “New York Times”, top news channels & magazines will feature the success story of EVOS Group.",
    "By 2050, EVOS Group will become the highest tax payer in the country and contribute a huge value in nation’s growth.",
    "By 2050, EVOS Group will be among the top 5 highest employment provider in the nation.",
    "By 2050, EVOS Group will be the dream employer for every graduate in the country.",
    "By 2050, EVOS Group will have the highest contribution in the spiritual development and the social upliftment of mankind in the world.",
    "By 2050, EVOS Group’s success story will be a case study in top management institutions worldwide.",
  ];

  const sectionRef = useRef(null);
  const textRefs = useRef([]);
  const imageRef = useRef(null);
  const lineProgressRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1️⃣ Set initial states
      gsap.set(textRefs.current, { y: 50, opacity: 0 });
      gsap.set(imageRef.current, { y: 50, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // Animate text with a 0.4s delay
      tl.to(
        textRefs.current,
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1,
          ease: "power3.out",
          delay: 0.4,
        },
        0
      );

      // Animate image with a 0.2s additional delay after text
      tl.to(
        imageRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.2,
        },
        0.2
      );

      // Red line scroll progress
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top center",
        end: "bottom bottom",
        onUpdate: (self) => {
          const progressHeight = self.progress * 100;
          gsap.to(lineProgressRef.current, {
            height: `${progressHeight}%`,
            ease: "power1.out",
            duration: self.direction === 1 ? 1.4 : 1,
          });
        },
      });

      // Fade in background image subtly
      gsap.from(".evos-bg", {
        opacity: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full py-10 overflow-hidden bg-gray-100">
      {/* Background Image */}
      <img
        src="/bg.png"
        alt="EVOS Background"
        className="absolute inset-0 w-full h-full object-cover evos-bg"
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Label */}
        <div className="flex justify-center mb-4">
          <div className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 text-xs">
            <FiHelpCircle />
            Founder’s Note
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-center text-[#E53935] text-2xl md:text-3xl uppercase tracking-wide mb-10">
          Think No Further Than an EVOS Lovemark
        </h2>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start relative">
          {/* Left Content */}
          <div className="lg:col-span-6 relative flex">
            {/* Gray Vertical Line */}
            <div className="absolute left-0 top-0 w-[8px] h-full bg-gray-300 rounded">
              {/* Red Progress Line */}
              <div
                ref={lineProgressRef}
                className="absolute left-0 top-0 w-full bg-red-500 rounded h-0"
              />
            </div>

            <div className="pl-6 space-y-2">
              {points.map((text, idx) => (
                <div
                  key={idx}
                  ref={(el) => (textRefs.current[idx] = el)}
                  className="bg-white px-5 py-1.5 text-sm text-gray-800 leading-relaxed relative"
                >
                  <span className="mr-2 text-black text-lg">•</span>
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-6">
            <div
              ref={imageRef}
              className="w-full h-[555px] overflow-hidden opacity-0"
            >
              <img
                src="https://images.unsplash.com/photo-1494526585095-c41746248156"
                alt="EVOS Vision"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EvosVision2050Section;
