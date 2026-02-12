import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
export const slides = [
  {
    year: "2014",
    title: "Foundational Vision",
    description:
      "Established the core architectural philosophy focused on clarity, balance, and functional beauty.",
    image:
      "https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    year: "2015",
    title: "Design Expansion",
    description:
      "Expanded design language with modern materials and spatial efficiency across multiple projects.",
    image:
      "https://images.pexels.com/photos/373912/pexels-photo-373912.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    year: "2016",
    title: "Urban Integration",
    description:
      "Delivered projects that seamlessly integrated architecture into dense urban environments.",
    image:
      "https://images.pexels.com/photos/373965/pexels-photo-373965.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    year: "2017",
    title: "Material Innovation",
    description:
      "Introduced refined material palettes enhancing durability and visual elegance.",
    image:
      "https://images.pexels.com/photos/417344/pexels-photo-417344.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    year: "2018",
    title: "Architectural Innovation",
    description:
      "Introduced cutting-edge design concepts that blend contemporary aesthetics with functional excellence.",
    image:
      "https://images.pexels.com/photos/373987/pexels-photo-373987.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    year: "2019",
    title: "Luxury Living",
    description:
      "Focused on high-end residential spaces emphasizing comfort, flow, and detail.",
    image:
      "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    year: "2020",
    title: "Sustainable Design",
    description:
      "Adopted sustainability-first practices with environmentally responsible construction.",
    image:
      "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    year: "2021",
    title: "Global Recognition",
    description:
      "Projects gained international recognition for architectural excellence.",
    image:
      "https://images.pexels.com/photos/373965/pexels-photo-373965.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    year: "2022",
    title: "Human-Centered Spaces",
    description:
      "Designed spaces prioritizing human experience, wellness, and adaptability.",
    image:
      "https://images.pexels.com/photos/461077/pexels-photo-461077.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    year: "2023",
    title: "Digital Integration",
    description:
      "Integrated smart technologies into architectural planning and execution.",
    image:
      "https://images.pexels.com/photos/373961/pexels-photo-373961.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    year: "2024",
    title: "Iconic Landmarks",
    description:
      "Delivered visually iconic structures with strong cultural identity.",
    image:
      "https://images.pexels.com/photos/267667/pexels-photo-267667.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    year: "2025",
    title: "Future Architecture",
    description:
      "Exploring next-generation architectural forms driven by innovation and purpose.",
    image:
      "https://images.pexels.com/photos/373903/pexels-photo-373903.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
];


const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const imageRef = useRef(null);
  const yearRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);

  const intervalRef = useRef(null);
  const pausedRef = useRef(false);
  const tlRef = useRef(null);

  /* ---------------- AUTOPLAY ---------------- */
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (!pausedRef.current) {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      }
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, []);

  /* ---------------- ANIMATIONS ---------------- */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      tlRef.current?.kill();

      const tl = gsap.timeline();

      tl.fromTo(
        imageRef.current,
        { opacity: 0, x: 80 },
        { opacity: 1, x: 0, duration: 1, ease: "power3.out" }
      )
        .fromTo(
          yearRef.current,
          { opacity: 0, x: 50 },
          { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" },
          "-=0.6"
        )
        .fromTo(
          titleRef.current,
          { opacity: 0, x: 50 },
          { opacity: 1, x: 0, duration: 0.7, ease: "power2.out" },
          "-=0.45"
        )
        .fromTo(
          descRef.current,
          { opacity: 0, x: 50 },
          { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" },
          "-=0.5"
        );

      tlRef.current = tl;
    });

    return () => ctx.revert();
  }, [activeIndex]);

  const slide = slides[activeIndex];

  return (
    <section className="w-full h-[400px] flex flex-col md:flex-row bg-[#F5F5F3]">
      {/* LEFT */}
      <div className="md:w-1/2 flex flex-col justify-center px-6 md:px-20 py-12 bg-[#F7F7F5]">
        <h2 ref={yearRef} className="text-4xl text-gray-800 mb-6">
          {slide.year}
        </h2>

        <div className="w-40 h-[2px] bg-[#C9B99A] mb-4 rounded-full" />

        <h3 ref={titleRef} className="text-2xl md:text-3xl text-gray-800 mb-6">
          {slide.title}
        </h3>

        <p
          ref={descRef}
          className="text-gray-700 uppercase text-xs tracking-wide leading-relaxed mb-10 max-w-lg"
        >
          {slide.description}
        </p>

        {/* Progress */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {slides.map((_, i) => (
              <span
                key={i}
                className={`h-[3px] rounded-full transition-all duration-300 ${i === activeIndex
                    ? "w-7 bg-[#C9B99A]"
                    : "w-3 bg-gray-300"
                  }`}
              />
            ))}
          </div>

          <span className="text-gray-400 text-xs tracking-wide">
            {activeIndex + 1} / {slides.length}
          </span>
        </div>
      </div>

      {/* RIGHT (HOVER PAUSE) */}
      <div
        className="md:w-1/2 overflow-hidden"
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
      >

        <img
          ref={imageRef}
          src={slide.image}
          alt={slide.title}
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default HeroSection;
