import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  {
    value: 25,
    suffix: "+",
    label: "CSR Projects",
    sub: "Completed Successfully",
    color: "#ff6b6b",
  },
  {
    value: 8,
    suffix: "+",
    label: "Cities Impacted",
    sub: "Across the Nation",
    color: "#facc15",
  },
  {
    value: 1000,
    suffix: "+",
    label: "Volunteers",
    sub: "Making a Difference",
    color: "#ff6b6b",
  },
  {
    value: 50000,
    suffix: "+",
    label: "Lives Touched",
    sub: "Through Our Initiatives",
    color: "#facc15",
  },
];

const ImpactSection = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const statRefs = useRef([]);
  const numberRefs = useRef([]);
  const buttonRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Heading
      gsap.from(headingRef.current.children, {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      // Stats cards
      gsap.from(statRefs.current, {
        y: 25,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          once: true,
        },
      });

      // Count up numbers
      numberRefs.current.forEach((el, index) => {
        const stat = stats[index];
        gsap.fromTo(
          el,
          { innerText: 0 },
          {
            innerText: stat.value,
            duration: 2,
            ease: "power2.out",
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              once: true,
            },
            onUpdate() {
              el.innerText =
                Math.floor(el.innerText).toLocaleString() + stat.suffix;
            },
          }
        );
      });

      // Button
      gsap.from(buttonRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: buttonRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-10 px-6 md:px-16 text-white"
      style={{
        background:
          "radial-gradient(circle at top, #2c3442 0%, #0f172a 60%, #020617 100%)",
      }}
    >
      {/* Heading */}
      <div ref={headingRef} className="text-center mb-20">
        <h2 className="text-3xl md:text-4xl tracking-wide">
          IMPACT & ACHIEVEMENTS
        </h2>
        <div className="mt-4 w-16 h-[3px] bg-yellow-400 mx-auto" />
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
        {stats.map((stat, index) => (
          <div
            key={index}
            ref={(el) => (statRefs.current[index] = el)}
          >
            <h3
              ref={(el) => (numberRefs.current[index] = el)}
              className="text-4xl md:text-5xl font-semibold"
              style={{ color: stat.color }}
            >
              0{stat.suffix}
            </h3>
            <p className="mt-4 text-lg">{stat.label}</p>
            <p className="mt-1 text-sm text-gray-400">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-20 text-center">
        <button
          ref={buttonRef}
          className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 transition px-6 py-3 rounded-md text-white font-medium shadow-lg"
        >
          📄 View Annual CSR Report
        </button>
        <p className="mt-4 text-sm text-gray-400">
          Discover our complete journey of social responsibility
        </p>
      </div>
    </section>
  );
};

export default ImpactSection;
