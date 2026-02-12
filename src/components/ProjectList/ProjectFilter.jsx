import React, { useLayoutEffect, useRef, useState } from "react";
import { FiGrid, FiClock, FiCalendar, FiCheckCircle } from "react-icons/fi";
import gsap from "gsap";

const filters = [
  { label: "All Project", value: "all", icon: FiGrid },
  { label: "Ongoing Projects", value: "ongoing", icon: FiClock },
  { label: "Upcoming Projects", value: "upcoming", icon: FiCalendar },
  { label: "Delivered Projects", value: "delivered", icon: FiCheckCircle },
];

const ProjectFilter = ({ onChange }) => {
  const [activeFilter, setActiveFilter] = useState("all");

  const containerRef = useRef(null);
  const itemsRef = useRef([]);

  useLayoutEffect(() => {
    // Respect reduced motion preferences
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Subtle entrance: sidebar items slide up & fade in
      gsap.from(itemsRef.current, {
        opacity: 0,
        y: 12,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.06,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleFilterClick = (value, index) => {
    if (value === activeFilter) return;

    setActiveFilter(value);
    onChange?.(value); // optional callback for parent

    // Micro-interaction for active change
    gsap.fromTo(
      itemsRef.current[index],
      { scale: 0.96 },
      {
        scale: 1,
        duration: 0.25,
        ease: "power2.out",
      }
    );
  };

  return (
    <aside
      ref={containerRef}
      className="w-[300px] bg-white px-10 py-3"
      aria-label="Project filters"
    >
      <div className="p-6">
        <ul className="space-y-5">
          {filters.map(({ label, value, icon: Icon }, index) => {
            const isActive = activeFilter === value;

            return (
              <li
                key={value}
                ref={(el) => (itemsRef.current[index] = el)}
                onClick={() => handleFilterClick(value, index)}
                className={`
                  flex items-center gap-3 text-sm cursor-pointer rounded-md
                  transition-colors duration-200
                  ${
                    isActive
                      ? "text-red-500 bg-red-100 p-2"
                      : "text-gray-700 px-2 hover:bg-gray-100"
                  }
                `}
                role="button"
                aria-pressed={isActive}
              >
                <Icon size={16} />
                <span>{label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
};

export default ProjectFilter;
