import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const CommuncationHeader = () => {
    const sectionRef = useRef(null);
    const imageWrapperRef = useRef(null);
    const topTextRef = useRef(null);
    const bottomTextRef = useRef(null);

    useLayoutEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const ctx = gsap.context(() => {
            /**
             * INITIAL STATE
             * Centered, portrait-style frame (mobile-like)
             * Center point never moves.
             */
            gsap.set(imageWrapperRef.current, {
                width: "320px",
                height: "100vh",
                top: "50%",
                left: "50%",
                xPercent: -50,
                yPercent: -50,
            });

            // Text is visible from the start (no opacity gating)
            gsap.set([topTextRef.current, bottomTextRef.current], {
                y: 8,
            });

            if (prefersReducedMotion) {
                gsap.set(imageWrapperRef.current, {
                    width: "100vw",
                    height: "100vh",
                });

                gsap.set([topTextRef.current, bottomTextRef.current], {
                    y: 0,
                });

                return;
            }

            /**
             * PRIMARY HERO EXPANSION
             * Width & height grow uniformly from the center.
             * No top/left animation → true symmetric widening.
             */
            gsap.to(imageWrapperRef.current, {
                width: "100vw",
                height: "100vh",
                duration: 1.8,
                ease: "power3.inOut",
            });

            /**
             * MICRO TEXT SETTLING
             * Text gently settles into place.
             * Keeps content visible while adding refinement.
             */
            gsap.to(topTextRef.current, {
                y: 0,
                duration: 0.9,
                ease: "power2.out",
                delay: 0.9,
            });

            gsap.to(bottomTextRef.current, {
                y: 0,
                duration: 0.9,
                ease: "power2.out",
                delay: 1.05,
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative w-full h-screen overflow-hidden bg-[#F0F0F0]"
        >
            {/* Animated Background Container */}
            <div
                ref={imageWrapperRef}
                className="absolute overflow-hidden"
            >
                <img
                    src="https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1800&q=80"
                    alt="Luxury building"
                    className="w-full h-full object-cover"
                />

                {/* Soft gray overlay */}
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full w-full px-20">
                {/* Top Left Text */}
                <div
                    ref={topTextRef}
                    className="absolute top-20 left-16 max-w-md"
                >
                    <h1 className="text-white text-[46px] leading-[1.15] font-normal tracking-wide uppercase">
                        Reflecting <br />Excellence  <br />And <br /> Elegance In <br /> Every Brick
          </h1>
                    </div>
            
        {/* Bottom Right Text */}
            <div
              ref={bottomTextRef}
                className="absolute bottom-4 right-16 max-w-xl text-left"
            >
                <h1 className="text-white text-[20px] leading-[1.15] font-normal w-90 tracking-wide">
                    Our range of ongoing projects are fine examples of the highest standards in construction. When completed, they’ll offer a life that is brimming with happiness and comfort.
                </h1>
            </div>
        </div>
    </section >
  );
};

export default CommuncationHeader;
