import React, { useLayoutEffect, useRef } from "react";
import { FiHelpCircle } from "react-icons/fi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WhoWeAreSection = () => {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {
            // Top Button Animation
            gsap.from(".who-btn", {
                opacity: 0,
                y: 20,
                duration: 0.6,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                },
            });

            // Left Side Animation (Heading + Image)
            gsap.from(".who-left > *", {
                opacity: 0,
                y: 40,
                duration: 0.8,
                ease: "power3.out",
                stagger: 0.15,
                scrollTrigger: {
                    trigger: ".who-left",
                    start: "top 75%",
                },
            });

            // Right Text Animation
            gsap.from(".who-text > *", {
                opacity: 0,
                y: 60,
                duration: 0.9,
                ease: "power3.out",
                stagger: 0.2,
                scrollTrigger: {
                    trigger: ".who-text",
                    start: "top 80%",
                },
            });

            // Background fade-in
            gsap.from(".who-bg", {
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
        <section ref={sectionRef} className="relative w-full bg-gray-100">
            {/* Background Image */}
            <img
                src="/bg.png"
                alt="Background"
                className="absolute inset-0 w-full h-full object-cover who-bg"
            />

            <div className="relative max-w-7xl mx-auto px-16 py-4">
                {/* Top Button */}
                <div className="who-btn inline-flex items-center gap-2 bg-black text-white px-4 py-2 text-xs">
                    <span>Who we Are</span>
                    <FiHelpCircle className="text-base" />
                </div>

                {/* Content */}
                <div className="grid grid-cols-12 items-start mt-6">
                    {/* Left: Image */}
                    <div className="who-left col-span-5 space-y-4">
                        <h2 className="text-[25px] leading-light font-medium tracking-wide text-[#E53935] uppercase">
                            A Journey of Excellence,
                            <br />
                            Since 17 Years
                        </h2>

                        <img
                            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
                            alt="City skyline"
                            className="w-85 h-80 object-cover"
                        />
                    </div>

                    {/* Right: Text */}
                    <div className="who-text col-span-7 mt-10">
                        <p className="mb-4 text-[25px]">
                            Our Long Road to Success
                        </p>

                        <p className="text-[#7A7A7A] text-[15px] leading-[1.2]">
                            EVOS Buildcon started its adventure more than 17 years ago and has
                            since grown to become one of Bhubaneswar, Odisha’s most renowned
                            luxury real estate developers by utilizing its vast industry
                            experience. The long road to success was traversed under the able
                            leadership of Mr. Kalinga Keshari Rath, a pivotal figure who has
                            become one of the most prominent faces in the Odisha real estate
                            industry.
                            <br />
                            <br />
                            Together with his inspired team, Rath helmed the creation of
                            majestic residential apartments and duplex properties across major
                            cities in Odisha like Bhubaneswar and Puri.
                            <br />
                            <br />
                            Presently, EVOS has delivered close to 6,30,637 sq. ft. of
                            residential properties and has a further 1,81,54,152 sq. ft. in
                            various stages of development. By the year 2027, the company aims
                            to deliver more than 5000 flats.
                            <br />
                            <br />
                            Our inspiring team is made up of talented individuals who wish to
                            change the real estate landscape of Odisha. Their unwavering zeal
                            and undying commitment has been the core reason behind our success
                            over the years.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhoWeAreSection;
