import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiHelpCircle } from "react-icons/fi";
import { FaBullseye, FaFlag, FaHeart } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const ideologyPoints = [
    {
        title: "Core Purpose",
        icon: <FaBullseye className="text-[#E53935] text-xl" />,
        text:
            "To bring meaningful transformation in the world by enhancing the quality of life in such a way that it makes the world a better and beautiful place to live and to grow.",
    },
    {
        title: "Mission",
        icon: <FaFlag className="text-[#E53935] text-xl" />,
        text:
            "By 2027, 31st March, EVOS Buildcon will become the most reliable company in Odisha by creating 5000 happy customers and thereby making a net worth of ₹1000 Cr.",
    },
    {
        title: "Big Hairy Audacious Goal",
        icon: <FaHeart className="text-[#E53935] text-xl" />,
        text:
            "To become the most loveable company in the world by creating 500 million happy customers and thereby making a net worth of $100 billion by 18th September, 2050.",
    },
];

const coreValues = [
    "Ownership",
    "Speed",
    "Reliability",
    "Quality",
    "Customer Centricity",
    "Continuous Upgradation",
];

const LeadershipCard = () => {
    const sectionRef = useRef(null);
    const imageRef = useRef(null);
    const textRefs = useRef([]);
    const coreValueRefs = useRef([]);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Set initial states
            gsap.set(imageRef.current, { xPercent: 12, yPercent: 12, scale: 1.05 });
            gsap.set(textRefs.current, { y: 40, opacity: 0 });
            gsap.set(coreValueRefs.current, { y: 40, opacity: 0 });

            // Scroll-triggered timeline
            // Example: add 0.5s delay before animations start
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    toggleActions: "play none none none",
                },
                delay: 0.5, // <-- this adds delay before timeline starts
            });

            // Image animation
            tl.to(imageRef.current, { xPercent: 0, yPercent: 0, scale: 1, duration: 1.4, ease: "power3.out" }, 0);

            // Ideology text animation
            tl.to(
                textRefs.current,
                { y: 0, opacity: 1, stagger: 0.15, duration: 1.2, ease: "power3.out" },
                0
            );

            // Core Values animation
            tl.to(
                coreValueRefs.current,
                { y: 0, opacity: 1, stagger: 0.1, duration: 1, ease: "power3.out" },
                0.3
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="relative w-full py-14 overflow-hidden">

            {/* Background Image */}
            <img
                src="/bg.png"     
                alt="Background"
                className="absolute inset-0 w-full h-full object-cover -z-10"
            />

            <div className="max-w-7xl mx-auto px-10">
                <div className="flex justify-center mb-6">
                    <div className="inline-flex items-center gap-2 bg-black border border-white/20 text-white px-4 py-2 text-xs">
                        <FiHelpCircle className="text-base" />
                        Core Ideology
                    </div>
                </div>

                <h2 className="text-center text-[#E53935] text-[32px] uppercase tracking-wide mb-10">
                    Moving Towards Success With a Sense of Purpose
                </h2>

                <div className="grid grid-cols-12 gap-1 px-6 items-start">
                    {/* Left Content */}
                    <div className="col-span-6 space-y-4">
                        {ideologyPoints.map((item, i) => (
                            <div
                                key={i}
                                ref={(el) => (textRefs.current[i] = el)}
                                className="flex flex-col gap-2"
                            >
                                <div className="flex">
                                    <div className="pt-1">{item.icon}</div>
                                    <div className="text-xl text-black font-medium ml-2">{item.title}</div>
                                </div>
                                <p className="text-gray-900 text-sm leading-[1.6] max-w-md">{item.text}</p>
                            </div>
                        ))}

                        {/* Core Values */}
                        <div className="pt-1">
                            <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm text-gray-900">
                                {coreValues.map((value, index) => (
                                    <span
                                        key={index}
                                        ref={(el) => (coreValueRefs.current[index] = el)}
                                        className="flex items-center gap-2"
                                    >
                                        <span className="w-2 h-2 rounded-full bg-black" />
                                        {value}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="col-span-6 relative">
                        {/* Red Block */}
                        <div className="absolute -right-6 -bottom-6 w-[97%] h-[97%] bg-[#D02440]" />

                        {/* Image */}
                        <div ref={imageRef} className="relative z-10">
                            <img
                                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e"
                                alt="EVOS Building"
                                className="w-full h-[420px] object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LeadershipCard;
