import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
    title: "Channel Partner Awards 2025",
    description:
      "Celebrating excellence and strategic partnerships across the region.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1600&q=80",
    title: "Annual Leadership Summit",
    description:
      "Recognizing leadership, innovation, and growth milestones.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=80",
    title: "Global Sales Meet",
    description:
      "Driving performance through collaboration and strategic vision.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=80",
    title: "Product Launch Conference",
    description:
      "Unveiling innovation that shapes the future of our industry.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
    title: "Corporate Networking Evening",
    description:
      "Building stronger relationships and expanding our network.",
  },
];

const SocialCarosal = () => {
  const trackRef = useRef(null);
  const slideRef = useRef(null);
  const autoplayRef = useRef(null);

  const [index, setIndex] = useState(0);
  const total = slides.length;

  const slideTo = (i) => {
    if (!slideRef.current) return;

    gsap.to(trackRef.current, {
      x: -i * slideRef.current.offsetWidth,
      duration: 0.8,
      ease: "power3.inOut",
    });
  };

  const next = () => setIndex((prev) => (prev + 1) % total);
  const prev = () => setIndex((prev) => (prev - 1 + total) % total);

  useLayoutEffect(() => {
    slideTo(index);
  }, [index]);

  useEffect(() => {
    autoplayRef.current = setInterval(next, 5000);
    return () => clearInterval(autoplayRef.current);
  }, []);

  return (
    <>
      {/* Carousel */}
      <div className="relative mt-6 overflow-hidden">
        <div ref={trackRef} className="flex will-change-transform">
          {slides.map((slide, i) => (
            <div
              key={i}
              ref={i === 0 ? slideRef : null}
              className="min-w-full px-15"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-[480px] object-cover"
                  draggable={false}
                />
              </div>

              {/* Content BELOW Image */}
              <div className="mt-6 max-w-3xl">
                <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-3">
                  {slide.title}
                </h2>

                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  {slide.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Arrows */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-6 top-1/2 -translate-y-1/2 
                     w-8 h-8 rounded-full bg-red-500 text-white 
                     flex items-center justify-center text-2xl
                     hover:bg-red-600 transition"
        >
          ‹
        </button>

        <button
          onClick={next}
          aria-label="Next slide"
          className="absolute right-6 top-1/2 -translate-y-1/2 
                     w-8 h-8 rounded-full bg-red-500 text-white 
                     flex items-center justify-center text-2xl
                     hover:bg-red-600 transition"
        >
          ›
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 py-6">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-2.5 h-2.5 rounded-full transition ${
              i === index ? "bg-red-500" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </>
  );
};

export default SocialCarosal;
