import React, { useLayoutEffect, useRef } from "react";
import { FiHelpCircle } from "react-icons/fi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FoundersNoteSection = () => {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {
            // Text reveal animation
            gsap.from(".founder-note > *", {
                opacity: 0,
                y: 50,
                duration: 0.9,
                ease: "power3.out",
                stagger: 0.18,
                scrollTrigger: {
                    trigger: ".founder-note",
                    start: "top 80%",
                },
            });

            // Fade-in background
            gsap.from(".founders-bg", {
                opacity: 0,
                duration: 1.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                },
            });
        }, sectionRef);

        return () => ctx.revert(); // cleanup
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative w-full overflow-hidden py-10 bg-gray-100"
        >
            {/* Background Image */}
            <img
                src="/bg.png"
                alt="EVOS Background"
                className="absolute inset-0 w-full h-full object-cover founders-bg"
            />

            {/* Subtle Pattern Overlay */}
            <div
                className="absolute inset-0 opacity-[0.06] bg-repeat"
                style={{
                    backgroundImage: "url('/evos-pattern.png')",
                }}
            />

            {/* Content */}
            <div className="founder-note relative max-w-5xl mx-auto px-6 py-4 text-center">
                {/* Label */}
                <div className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 text-xs mb-3">
                    <FiHelpCircle className="text-base" />
                    Founder’s Note
                </div>

                {/* Heading */}
                <h2 className="text-[#E53935] text-[28px] md:text-[32px] uppercase tracking-wide">
                    Think No Further Than an EVOS Lovemark
                </h2>

                {/* Subheading */}
                <p className="mt-1 text-sm text-gray-600">
                    (Managing Director, EVOS Group) IIM Bangalore Alumni, B.Tech
                    (Mechanical Engg.)
                </p>

                {/* Body Text */}
                <p className="mt-2 text-[14px] md:text-[15px] leading-[1.9] text-gray-700 max-w-4xl mx-auto">
                    Mr. Kalinga Keshari Rath, a first-generation entrepreneur, and the
                    Managing Director of EVOS Buildcon, symbolizes excellence in Odisha’s
                    real estate industry. With a superb academic background from IIM
                    Bangalore and over 17 years of industry experience, Mr. Rath has
                    navigated EVOS Buildcon to become one of Odisha’s most trusted real
                    estate brands.
                    <br />
                    <br />
                    Mr. Rath, an energetic leader, encourages innovation and drives
                    positive shifts inside the real estate market of Odisha. Under his
                    leadership, EVOS Buildcon has redefined luxury standards and changed
                    the lifestyle perception of Bhubaneshwar. Mr. Rath’s objective is to
                    make EVOS the largest publicly listed real estate company in India,
                    with an extensive portfolio covering residential, commercial,
                    educational, hospitality, and retail sectors.
                </p>
            </div>
        </section>
    );
};

export default FoundersNoteSection;
