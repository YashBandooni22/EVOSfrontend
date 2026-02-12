import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

const images = [
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
];

const TestimonialCarousel = () => {
    const trackRef = useRef(null);
    const slideRef = useRef(null);
    const autoplayRef = useRef(null);

    const [index, setIndex] = useState(0);
    const total = images.length;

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
                    {images.map((src, i) => (
                        <div
                            key={i}
                            ref={i === 0 ? slideRef : null}
                            className="min-w-full relative px-15"
                        >
                            <img
                                src={src}
                                alt="Channel Partner Awards"
                                className="w-full h-[480px] object-cover"
                                draggable={false}
                            />
                        </div>
                    ))}
                </div>

                <button
                    onClick={prev}
                    aria-label="Previous slide"
                    className="absolute left-6 top-1/2 -translate-y-1/2 
                     w-8 h-8 rounded-full bg-red-500 text-white 
                     flex items-center justify-center text-2xl
                     shadow-lg hover:bg-red-600 transition"
                >
                    ‹
                </button>

                <button
                    onClick={next}
                    aria-label="Next slide"
                    className="absolute right-6 top-1/2 -translate-y-1/2 
                     w-8 h-8 rounded-full bg-red-500 text-white 
                     flex items-center justify-center text-2xl
                     shadow-lg hover:bg-red-600 transition"
                >
                    ›
                </button>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 py-6">
                {images.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setIndex(i)}
                        aria-label={`Go to slide ${i + 1}`}
                        className={`w-2.5 h-2.5 rounded-full transition ${i === index ? "bg-red-500" : "bg-gray-300"
                            }`}
                    />
                ))}
            </div>
        </>
    );
};


export default TestimonialCarousel