import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const HeroMakersSection = () => {
  const sectionRef = useRef(null);
  const imageWrapperRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // INITIAL STATE: image below text, small
      gsap.set(imageWrapperRef.current, {
        width: "720px",
        height: "60vh",
        top: "100%", // start below visible section
        left: "50%",
        xPercent: -50,
        yPercent: -50, // centers image around its center
      });

      if (prefersReducedMotion) {
        gsap.set(imageWrapperRef.current, {
          top: "50%",
          width: "100vw",
          height: "100vh",
        });
        return;
      }

      // ANIMATION: lift image up and expand to full screen
      gsap.to(imageWrapperRef.current, {
        top: "50%",
        width: "100vw",
        height: "100vh",
        duration: 1.8,
        ease: "power3.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-gray-300"
    >
      {/* Text: always visible on top */}
      <div className="relative z-10 flex flex-col  items-center justify-center  h-full px-6 text-center ">
        <h1 className="text-[32px] leading-[1.2] tracking-wide font-medium text-white max-w-3xl">
          PRESENTING THE MAKERS OF
          <br />
          ODISHA’S FINEST RESIDENCES
        </h1>
      </div>

      {/* Animated Image */}
      <div
        ref={imageWrapperRef}
        className="absolute left-0 overflow-hidden z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
          alt="Odisha residences skyline"
          className="w-full h-full object-cover"
        />
        {/* Optional overlay for contrast */}
        <div className="absolute inset-0 bg-black/30" />
      </div>
    </section>
  );
};

export default HeroMakersSection;
