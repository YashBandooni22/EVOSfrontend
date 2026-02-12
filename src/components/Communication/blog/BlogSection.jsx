import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const pressReleases = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1603575449294-68d8c0c52f69",
    title: "Important Update on Flow (FLOW) Network Security Incident",
    description:
      "Upon learning of the incident, Binance acted swiftly to protect our users and the broader ecosystem.",
    date: "2026-01-02",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
    title: "Important Update on Flow (FLOW) Network Security Incident",
    description:
      "Upon learning of the incident, Binance acted swiftly to protect our users and the broader ecosystem.",
    date: "2026-01-02",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    title: "Important Update on Flow (FLOW) Network Security Incident",
    description:
      "Upon learning of the incident, Binance acted swiftly to protect our users and the broader ecosystem.",
    date: "2026-01-02",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1509395176047-4a66953fd231",
    title: "Important Update on Flow (FLOW) Network Security Incident",
    description:
      "Upon learning of the incident, Binance acted swiftly to protect our users and the broader ecosystem.",
    date: "2026-01-02",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156",
    title: "Important Update on Flow (FLOW) Network Security Incident",
    description:
      "Upon learning of the incident, Binance acted swiftly to protect our users and the broader ecosystem.",
    date: "2026-01-02",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
    title: "Important Update on Flow (FLOW) Network Security Incident",
    description:
      "Upon learning of the incident, Binance acted swiftly to protect our users and the broader ecosystem.",
    date: "2026-01-02",
  },
];

const BlogGrid = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="px-15 py-16 bg-[#f5f5f5]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {pressReleases.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className="group"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[220px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="mt-6">
                <h3 className="text-[15px] font-semibold text-gray-900 leading-snug">
                  {item.title}
                </h3>

                <p className="mt-4 text-[11px] uppercase text-gray-600 leading-relaxed tracking-wide">
                  {item.description}
                </p>

                <p className="mt-6 text-[11px] text-gray-500">
                  {item.date}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="flex justify-center mt-14">
          <button className="bg-red-600 text-white text-xs px-6 py-2 hover:bg-red-700 transition">
            View More
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogGrid;
