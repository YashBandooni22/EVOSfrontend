import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaBuilding, FaLeaf, FaUsers } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const focusAreas = [
  {
    icon: <FaBuilding className="text-white text-xl" />,
    title: "COMMUNITY DEVELOPMENT",
    description:
      "Uplifting lives through infrastructure and education",
    bgColor: "bg-red-500",
  },
  {
    icon: <FaLeaf className="text-white text-xl" />,
    title: "ENVIRONMENTAL SUSTAINABILITY",
    description:
      "Preserving nature for generations to come",
    bgColor: "bg-green-600",
  },
  {
    icon: <FaUsers className="text-white text-xl" />,
    title: "EMPLOYEE WELFARE",
    description:
      "Caring for those who build with us",
    bgColor: "bg-orange-500",
  },
];

const KeyFocusAreas = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".focus-card");

      // Force initial state
      gsap.set(cards, { opacity: 0, y: 40 });

      gsap.to(cards, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true, // prevents re-trigger glitch
          invalidateOnRefresh: true,
        },
      });

      // Refresh after layout stabilizes
      ScrollTrigger.refresh();

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#f3f3f3] py-10 px-15">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl text-gray-800">
            KEY FOCUS AREAS
          </h2>
          <p className="text-gray-500 mt-3">
            Our pillars of positive change and sustainable impact
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {focusAreas.map((area, index) => (
            <div
              key={index}
              className="focus-card bg-white rounded-xl shadow-sm hover:shadow-md transition duration-300 py-8 px-10 text-center"
            >
              <div
                className={`w-14 h-14 mx-auto flex items-center justify-center rounded-md shadow-md ${area.bgColor}`}
              >
                {area.icon}
              </div>

              <h3 className="mt-8 text-lg font-semibold text-gray-800 tracking-wide">
                {area.title}
              </h3>

              <p className="mt-4 text-sm text-gray-600 leading-relaxed max-w-xs mx-auto">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyFocusAreas;
