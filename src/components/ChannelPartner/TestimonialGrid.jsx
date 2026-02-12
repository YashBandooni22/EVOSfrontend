import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const awards = [
  {
    id: 1,
    year: "2025",
    title: "Award Name",
    awardedBy: "Awarded By",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  },
  {
    id: 2,
    year: "2025",
    title: "Award Name",
    awardedBy: "Awarded By",
    image:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad",
  },
  {
    id: 3,
    year: "2025",
    title: "Award Name",
    awardedBy: "Awarded By",
    image:
      "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b",
  },
  {
    id: 4,
    year: "2025",
    title: "Award Name",
    awardedBy: "Awarded By",
    image:
      "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b",
  },
  {
    id: 5,
    year: "2025",
    title: "Award Name",
    awardedBy: "Awarded By",
    image:
      "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b",
  },
  {
    id: 6,
    year: "2025",
    title: "Award Name",
    awardedBy: "Awarded By",
    image:
      "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b",
  },
  {
    id: 7,
    year: "2025",
    title: "Award Name",
    awardedBy: "Awarded By",
    image:
      "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b",
  },
  {
    id: 8,
    year: "2025",
    title: "Award Name",
    awardedBy: "Awarded By",
    image:
      "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b",
  },
];

const TestimonialGrid = () => {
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
        y: 30,
        duration: 0.4,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="px-15 py-10 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {awards.map((award, index) => (
          <div
            key={award.id}
            ref={(el) => (cardsRef.current[index] = el)}
            className="group relative overflow-hidden bg-black"
          >
            {/* Image */}
            <img
              src={award.image}
              alt={award.title}
              className="w-full h-[220px] object-cover transition-transform duration-700 group-hover:scale-[1.05]"
            />
            <span className="absolute top-3 right-3 z-10 text-xs bg-black/70 text-white px-2 py-1">
              {award.year}
            </span>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">

              <h3 className="text-sm font-medium">{award.title}</h3>
              <p className="text-xs opacity-80">{award.awardedBy}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialGrid;
