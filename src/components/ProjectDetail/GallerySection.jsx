import React, { useState, useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const tabs = ["Exterior Views", "Interior Design", "Amenities"];

const galleryData = {
  "Exterior Views": [
    "https://images.unsplash.com/photo-1501183638710-841dd1904471",
    "https://images.unsplash.com/photo-1527030280862-64139fba04ca",
    "https://images.unsplash.com/photo-1484154218962-a197022b5858",
    "https://images.unsplash.com/photo-1502005097973-6a7082348e28",
  ],
  "Interior Design": [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7",
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0",
    "https://images.unsplash.com/photo-1600210492493-0946911123ea",
  ],
  Amenities: [
    "https://images.unsplash.com/photo-1571902943202-507ec2618e8f",
    "https://images.unsplash.com/photo-1592928302636-c83cf1e1c887",
    "https://images.unsplash.com/photo-1600054800747-1b0b0a6c6c0d",
    "https://images.unsplash.com/photo-1590490360182-c33d57733427",
  ],
};

const GallerySection = () => {
  const [activeTab, setActiveTab] = useState("Exterior Views");
  const containerRef = useRef(null);

  const images = galleryData[activeTab];

  useLayoutEffect(() => {
    // Accessibility: respect reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray(".gallery-item");
      const largeItem = document.querySelector(".gallery-item--large");

      // Initial state (single paint)
      gsap.set(items, { opacity: 0, y: 20 });

      const tl = gsap.timeline();

      // Top row reveal (staggered)
      tl.to(items.slice(0, 3), {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.08,
      });

      // Full-width image reveals last
      tl.to(
        largeItem,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        "-=0.1"
      );
    }, containerRef);

    return () => ctx.revert();
  }, [activeTab]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const wrappers = gsap.utils.toArray(".gallery-hover");

      wrappers.forEach((wrapper) => {
        const img = wrapper.querySelector("img");

        gsap.set(img, { scale: 1 });

        wrapper.addEventListener("mouseenter", () => {
          gsap.to(img, {
            scale: 1.05,
            duration: 0.5,
            ease: "power3.out",
          });
        });

        wrapper.addEventListener("mouseleave", () => {
          gsap.to(img, {
            scale: 1,
            duration: 0.5,
            ease: "power3.out",
          });
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-10 bg-white">
      <div ref={containerRef} className="max-w-7xl mx-auto px-16 md:px-16 ">
        {/* Header */}
        <h2 className="text-2xl tracking-widest text-black font-medium uppercase mb-6">
          Gallery
        </h2>

        {/* Toggle Tabs */}
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="inline-flex bg-gray-100 rounded-full p-1 mb-10"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab;

            return (
              <button
                key={tab}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-1 text-xs rounded-full transition-all duration-200
                  ${
                    isActive
                      ? "bg-white text-black shadow-sm"
                      : "text-gray-600 hover:text-black"
                  }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Top Row */}
          {images.slice(0, 3).map((src, index) => (
            <div
              key={index}
              className="gallery-item gallery-hover w-full h-[200px] rounded-lg overflow-hidden"
            >
              <img
                src={src}
                alt=""
                className="w-full h-full object-cover will-change-transform"
                loading="lazy"
              />
            </div>
          ))}

          {/* Full Width Image */}
          <div className="gallery-item gallery-item--large gallery-hover md:col-span-3 w-full h-[320px] mt-4 rounded-lg overflow-hidden">
            <img
              src={images[3]}
              alt=""
              className="w-full h-full object-cover will-change-transform"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
