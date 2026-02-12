import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const images = [
  "https://images.unsplash.com/photo-1496560736447-4a3a3a6a9b92",
  "https://images.unsplash.com/photo-1465447142348-e9952c393450",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1487958449943-2429e8be8625",
  "https://images.unsplash.com/photo-1529421306624-2a8a5d6d7f28",
  "https://images.unsplash.com/photo-1501183638710-841dd1904471",
];

const ConstructionGallery = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tallImages = gsap.utils.toArray(".cg-tall");
      const centerTop = gsap.utils.toArray(".cg-center-top");
      const centerBottom = gsap.utils.toArray(".cg-center-bottom");
      const allItems = gsap.utils.toArray(".cg-item");

      // Initial state
      gsap.set(allItems, { opacity: 0, y: 24 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });

      // Tall images first (visual anchors)
      tl.to(tallImages, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.15,
      });

      // Center top row
      tl.to(
        centerTop,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.1,
        },
        "-=0.35"
      );

      // Center bottom row (slightly delayed)
      tl.to(
        centerBottom,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.1,
        },
        "-=0.25"
      );

      // Subtle parallax for tall images only
      tallImages.forEach((el) => {
        gsap.to(el.querySelector("img"), {
          y: -30,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      // Hover interactions
      allItems.forEach((item) => {
        const img = item.querySelector("img");
        const overlay = item.querySelector(".cg-overlay");

        item.addEventListener("mouseenter", () => {
          gsap.to(img, {
            scale: 1.05,
            duration: 0.5,
            ease: "power3.out",
          });
          gsap.to(overlay, {
            opacity: 1,
            duration: 0.4,
            ease: "power2.out",
          });
        });

        item.addEventListener("mouseleave", () => {
          gsap.to(img, {
            scale: 1,
            duration: 0.5,
            ease: "power3.out",
          });
          gsap.to(overlay, {
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-16">
        {/* Heading */}
        <h2 className="text-2xl font-medium text-black tracking-wide">
          CONSTRUCTION IMAGE
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Strategically located with excellent connectivity
        </p>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Left Tall */}
          <div className="cg-item cg-tall lg:row-span-2 h-[420px] lg:h-full rounded-xl overflow-hidden relative">
            <img
              src={images[0]}
              alt=""
              className="w-full h-full object-cover will-change-transform"
            />
            <div className="cg-overlay absolute inset-0 bg-black/20 opacity-0 pointer-events-none" />
          </div>

          {/* Center Top */}
          <div className="cg-item cg-center-top h-[200px] rounded-xl overflow-hidden relative">
            <img
              src={images[1]}
              alt=""
              className="w-full h-full object-cover will-change-transform"
            />
            <div className="cg-overlay absolute inset-0 bg-black/20 opacity-0 pointer-events-none" />
          </div>

          <div className="cg-item cg-center-top h-[200px] rounded-xl overflow-hidden relative">
            <img
              src={images[2]}
              alt=""
              className="w-full h-full object-cover will-change-transform"
            />
            <div className="cg-overlay absolute inset-0 bg-black/20 opacity-0 pointer-events-none" />
          </div>

          {/* Right Tall */}
          <div className="cg-item cg-tall lg:row-span-2 h-[420px] lg:h-full rounded-xl overflow-hidden relative">
            <img
              src={images[5]}
              alt=""
              className="w-full h-full object-cover will-change-transform"
            />
            <div className="cg-overlay absolute inset-0 bg-black/20 opacity-0 pointer-events-none" />
          </div>

          {/* Center Bottom */}
          <div className="cg-item cg-center-bottom h-[200px] rounded-xl overflow-hidden relative">
            <img
              src={images[3]}
              alt=""
              className="w-full h-full object-cover will-change-transform"
            />
            <div className="cg-overlay absolute inset-0 bg-black/20 opacity-0 pointer-events-none" />
          </div>

          <div className="cg-item cg-center-bottom h-[200px] rounded-xl overflow-hidden relative">
            <img
              src={images[4]}
              alt=""
              className="w-full h-full object-cover will-change-transform"
            />
            <div className="cg-overlay absolute inset-0 bg-black/20 opacity-0 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConstructionGallery;
