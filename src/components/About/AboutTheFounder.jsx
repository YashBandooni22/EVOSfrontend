import React, { useLayoutEffect, useRef } from "react";
import { FiHelpCircle } from "react-icons/fi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AboutTheFounder = () => {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {
            /* -----------------------------
               Left Content – Text Reveal
               -----------------------------
               Text comes from bottom to position
               Stagger = better readability
            */
            gsap.from(".founder-text > *", {
                opacity: 0,
                y: 60,
                duration: 0.9,
                ease: "power3.out",
                stagger: 0.18,
                scrollTrigger: {
                    trigger: ".founder-text",
                    start: "top 80%",
                },
            });

            /* -----------------------------
               Right Image – Subtle Presence
               -----------------------------
               Gentle fade + lift (no distraction)
            */
            gsap.from(".founder-image", {
                opacity: 0,
                y: 40,
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: ".founder-image",
                    start: "top 80%",
                },
            });
        }, sectionRef);

        return () => ctx.revert(); // cleanup
    }, []);

    return (
        <section ref={sectionRef} className="w-full relative">
            {/* Background Image */}
            <img
                src="/background.png"
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay Content */}
            <div className="relative max-w-7xl mx-auto px-4 py-4 grid grid-cols-12 gap-16 items-center">
                {/* Left Content */}
                <div className="founder-text col-span-7 text-white border border-white bg-white/10 backdrop-blur-md p-8">
                    {/* Top Label */}
                    <div className="inline-flex items-center gap-2 bg-black px-4 py-2 text-xs mb-3">
                        <span>About The Founder</span>
                        <FiHelpCircle className="text-base" />
                    </div>

                    {/* Heading */}
                    <h2 className="text-[32px] leading-tight uppercase mb-2 text-black">
                        Helming the Ship with
                        <br />
                        Passion and Perfection
                    </h2>

                    {/* Name */}
                    <p className="text-[#E53935] text-[32px] mt-2">
                        Sri Kalinga Keshari Rath
                    </p>

                    {/* Designation */}
                    <p className="text-sm text-black mt-1 max-w-md">
                        (Managing Director, EVOS Group) IIM Bangalore Alumni, B.Tech
                        (Mechanical Engg.)
                    </p>

                    {/* Description */}
                    <p className="mt-3 text-[11px] leading-[1.9] text-black max-w-2xl uppercase">
                        Mr. Kalinga Keshari Rath, a first-generation entrepreneur, and the
                        Managing Director of EVOS Buildcon, symbolizes excellence in
                        Odisha’s real estate industry.
                        <br />
                        <br />
                        With a superb academic background from IIM Bangalore and over 17
                        years of industry experience, Mr. Rath has navigated EVOS Buildcon
                        to become one of Odisha’s most trusted real estate brands.
                        <br />
                        <br />
                        Under his leadership, EVOS Buildcon has redefined luxury standards
                        and changed the lifestyle perception of Bhubaneshwar.
                    </p>
                </div>

                {/* Right Image */}
                <div className="col-span-5 flex justify-end">
                    <img
                        src="/user.png"
                        alt="Sri Kalinga Keshari Rath"
                        className="founder-image w-[720px] h-[500px] object-contain"
                    />
                </div>
            </div>
        </section>
    );
};

export default AboutTheFounder;
