import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const awards = [
    {
        id: 1,
        year: "2025",
        title: "Excellence in Channel Growth",
        awardedBy: "Global Business Awards",
        description:
            "Recognized for outstanding contribution to channel expansion and strategic partnerships.",
        image:
            "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    },
    {
        id: 2,
        year: "2025",
        title: "Innovation Leadership Award",
        awardedBy: "Industry Leaders Forum",
        description:
            "Awarded for driving innovation and delivering impactful business solutions.",
        image:
            "https://images.unsplash.com/photo-1543269865-cbf427effbad",
    },
    {
        id: 3,
        year: "2025",
        title: "Best Performance Award",
        awardedBy: "Corporate Excellence Summit",
        description:
            "Honoring consistent performance and exceptional delivery standards.",
        image:
            "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b",
    },
    {
        id: 4,
        year: "2025",
        title: "Customer Trust Award",
        awardedBy: "Enterprise Connect",
        description:
            "Celebrating commitment to customer satisfaction and long-term relationships.",
        image:
            "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b",
    },
    {
        id: 5,
        year: "2025",
        title: "Strategic Partner Award",
        awardedBy: "Global Partner Network",
        description:
            "Recognized for building strong strategic alliances and partnerships.",
        image:
            "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b",
    },
    {
        id: 6,
        year: "2025",
        title: "Market Expansion Award",
        awardedBy: "Business Growth Council",
        description:
            "Awarded for exceptional market penetration and growth initiatives.",
        image:
            "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b",
    },
];

const SocialGrid = () => {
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {awards.map((award, index) => (
                    <div
                        key={award.id}
                        ref={(el) => (cardsRef.current[index] = el)}
                        className="group bg-white"
                    >
                        {/* Image Wrapper */}
                        <div className="relative overflow-hidden">
                            <img
                                src={award.image}
                                alt={award.title}
                                className="w-full h-[220px] object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                            />

                            {/* Year Badge */}
                            <span className="absolute top-3 right-3 text-xs bg-black/70 text-white px-2 py-1">
                                {award.year}
                            </span>
                        </div>

                        {/* Content Below Image */}
                        <div className="pt-4">
                            <h3 className="text-sm font-semibold text-gray-900">
                                {award.title}
                            </h3>

                            <p className="text-xs text-gray-500 mt-1">
                                {award.awardedBy}
                            </p>

                            <p className="text-xs text-gray-600 mt-3 leading-relaxed">
                                {award.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default SocialGrid;
