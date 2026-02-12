import React, { useLayoutEffect, useRef } from "react";
import {
  HiOutlineOfficeBuilding,
  HiOutlineHome,
  HiOutlineCalendar,
  HiOutlineTrendingUp,
} from "react-icons/hi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const overviewItems = [
  {
    icon: HiOutlineOfficeBuilding,
    label: "Total Towers",
    value: "4 Towers",
  },
  {
    icon: HiOutlineHome,
    label: "Total Units",
    value: "320 Units",
  },
  {
    icon: HiOutlineCalendar,
    label: "Possession",
    value: "Dec 2026",
  },
  {
    icon: HiOutlineTrendingUp,
    label: "Price Range",
    value: "₹85L – ₹2.5Cr",
  },
];

const highlights = [
  "Prime location in Downtown Business District",
  "RERA registered and approved project",
  "Earthquake-resistant RCC framed structure",
  "VRV/VRF air conditioning in all rooms",
  "Modular kitchen with premium fittings",
  "Video door security system",
  "100% power backup for common areas",
  "Rainwater harvesting system",
  "Close to metro station and major highways",
];

const ProjectOverviewAnimated = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const aboutRef = useRef(null);
  const highlightsRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      /* SECTION HEADER */
      gsap.from("h2", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      });

      /* OVERVIEW CARDS */
      gsap.from(cardsRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: cardsRef.current[0],
          start: "top 85%",
        },
      });

      /* ABOUT TEXT */
      gsap.from(aboutRef.current.children, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 85%",
        },
      });

      /* HIGHLIGHTS LIST */
      gsap.from(highlightsRef.current.children, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: highlightsRef.current,
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="max-w-[1440px] mx-auto px-17 py-14 bg-[#F9FAFB]"
    >
      {/* PROJECT OVERVIEW */}
      <h2 className="text-2xl tracking-widest text-gray-700 mb-8">
        PROJECT OVERVIEW
      </h2>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
        {overviewItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="border border-gray-200 p-6 bg-white will-change-transform"
            >
              <Icon className="text-red-500 text-[25px] mb-4" />
              <p className="text-md text-gray-500 mb-2">{item.label}</p>
              <p className="text-xl font-medium text-black">{item.value}</p>
            </div>
          );
        })}
      </div>

      {/* ABOUT + HIGHLIGHTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
        {/* About the Project */}
        <div ref={aboutRef}>
          <h3 className="text-xl tracking-widest text-gray-700 mb-4">
            ABOUT THE PROJECT
          </h3>

          <p className="text-md text-gray-600 mb-4">
            Skyline Residency is a premium residential project that redefines
            luxury living in the heart of Mumbai. Spread across 5 acres of
            prime land, this development offers meticulously designed 2, 3,
            and 4 BHK apartments that combine contemporary architecture with
            world-class amenities.
          </p>

          <p className="text-md text-gray-600">
            Each residence is crafted with attention to detail, featuring
            spacious layouts, premium finishes, and panoramic views of the
            city skyline. The project is strategically located with excellent
            connectivity to major business hubs, educational institutions, and
            entertainment centers.
          </p>
        </div>

        {/* Key Highlights */}
        <div>
          <h3 className="text-2xl tracking-widest text-gray-700 mb-4">
            KEY HIGHLIGHTS
          </h3>

          <ul ref={highlightsRef} className="space-y-2">
            {highlights.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-md text-gray-600 will-change-transform"
              >
                <span className="mt-2.5 w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ProjectOverviewAnimated;
