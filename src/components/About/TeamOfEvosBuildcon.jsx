import React, { useState, useRef, useLayoutEffect } from "react";
import { FiHelpCircle } from "react-icons/fi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const teamData = [
    {
        id: 1,
        name: "Mr. Muridae Singh",
        role: "Vice President - Project",
        description: [
            "Day-to-day operations with the company’s long-term vision. Her commitment to social responsibility has made a lasting impact through various CSR initiatives under the Dolerium Trust, reinforcing the group’s promise to build not just structures, but strong communities.",
            "Commitment to social responsibility has made a lasting impact through various CSR initiatives under the Dolerium Trust, reinforcing the group’s promise to build not just structures, but strong communities.",
            "Commitment to social responsibility has made a lasting impact through various CSR initiatives under the Dolerium Trust, reinforcing the group’s promise to build not just structures, but strong communities."
        ],
        image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
        id: 2,
        name: "Mr. Chandan Kumar",
        role: "Vice President - Sales and Marketing",
        description: [
            "Day-to-day operations with the company’s long-term vision. Her commitment to social responsibility has made a lasting impact through various CSR initiatives under the Dolerium Trust, reinforcing the group’s promise to build not just structures, but strong communities.",
            "Commitment to social responsibility has made a lasting impact through various CSR initiatives under the Dolerium Trust, reinforcing the group’s promise to build not just structures, but strong communities.",
            "Commitment to social responsibility has made a lasting impact through various CSR initiatives under the Dolerium Trust, reinforcing the group’s promise to build not just structures, but strong communities."
        ],
        image: "https://randomuser.me/api/portraits/men/65.jpg",
    },
    {
        id: 3,
        name: "Mr. Chandan Kumar",
        role: "Vice President - Sales and Marketing",
        description: [
            "Day-to-day operations with the company’s long-term vision. Her commitment to social responsibility has made a lasting impact through various CSR initiatives under the Dolerium Trust, reinforcing the group’s promise to build not just structures, but strong communities.",
            "Commitment to social responsibility has made a lasting impact through various CSR initiatives under the Dolerium Trust, reinforcing the group’s promise to build not just structures, but strong communities.",
            "Commitment to social responsibility has made a lasting impact through various CSR initiatives under the Dolerium Trust, reinforcing the group’s promise to build not just structures, but strong communities."
        ],
        image: "https://randomuser.me/api/portraits/men/65.jpg",
    },
];

const TeamOfEvosBuildcon = () => {
    const [hoveredId, setHoveredId] = useState(null);
    const cardsRef = useRef([]);
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {
            // Set initial state: all cards slightly below and transparent
            gsap.set(cardsRef.current, { y: 50, opacity: 0 });

            // Animate cards with stagger
            gsap.to(cardsRef.current, {
                y: 0,
                opacity: 1,
                duration: 1.2,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: cardsRef.current[0],
                    start: "top 85%",
                    toggleActions: "play none none none",
                },
            });

            // Fade-in background image subtly
            gsap.from(".team-bg", {
                opacity: 0,
                duration: 1.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative w-full overflow-hidden bg-[#F6F5F3] py-10"
        >
            {/* Background Image */}
            <img
                src="/bg.png"
                alt="Team Background"
                className="absolute inset-0 w-full h-full object-cover team-bg"
            />

            <div className="max-w-7xl mx-auto px-10 relative">
                <div className="flex flex-col justify-center items-center mb-8">
                    <div className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 text-xs">
                        <FiHelpCircle className="text-base" />
                        Team Of Evos Buildcon
                    </div>

                    <h2 className="text-center text-[#E53935] text-[30px] uppercase mt-3">
                        Moving Towards Success With a Sense of Purpose
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {teamData.map((member, index) => {
                        const isHovered = hoveredId === member.id;

                        return (
                            <div
                                key={member.id}
                                ref={(el) => (cardsRef.current[index] = el)}
                                className="relative h-[370px] overflow-hidden cursor-pointer group"
                                onMouseEnter={() => setHoveredId(member.id)}
                                onMouseLeave={() => setHoveredId(null)}
                            >
                                {/* Image */}
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />

                                {/* Default Name Overlay */}
                                <div
                                    className={`absolute bottom-0 w-full p-6 text-white transition-opacity duration-300 ${isHovered ? "opacity-0" : "opacity-100"}`}
                                >
                                    {/* Bottom Shadow Gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                                    {/* Text */}
                                    <div className="relative z-10">
                                        <p className="font-medium">{member.name}</p>
                                        <p className="text-xs opacity-90">{member.role}</p>
                                    </div>
                                </div>

                                {/* Hover Content */}
                                <div
                                    className={`absolute inset-0 p-4 text-white transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}
                                >
                                    {/* Glass Layer */}
                                    <div className="absolute inset-0 bg-black/55 backdrop-blur-lg" />

                                    {/* Content */}
                                    <div className="relative z-10 h-full flex flex-col">
                                        <h3 className="text-lg font-medium">{member.name}</h3>

                                        <div className="space-y-2 mt-1 overflow-y-auto max-h-[460px]">
                                            {member.description.map((para, idx) => (
                                                <p key={idx} className="text-xs leading-[1.8] opacity-90">
                                                    {para}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default TeamOfEvosBuildcon;
