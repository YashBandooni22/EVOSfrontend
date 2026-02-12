import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SustainabilitySection = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Headline reveal — establishes narrative first
      gsap.from(".sustainability-heading", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      // Supporting copy — follows headline, reinforces intent
      gsap.from(".sustainability-copy", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
        },
      });

      // Left image — subtle rise, no scale (keeps authenticity)
      gsap.from(".sustainability-image-left", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".sustainability-image-left",
          start: "top 80%",
        },
      });

      // Right image — slightly delayed to create visual rhythm
      gsap.from(".sustainability-image-right", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".sustainability-image-right",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-white px-6 py-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left column */}
        <div>
          <h2 className="sustainability-heading text-2xl md:text-2xl  text-gray-900  mb-6 leading-snug">
            Moving Towards <br />
            The Future With Responsibility
          </h2>

          <img
            src="/images/environment-group.jpg"
            alt="World Environment Day tree plantation"
            className="sustainability-image-left w-full rounded-lg object-cover"
          />
        </div>

        {/* Right column */}
        <div>
          <p className="sustainability-copy text-gray-700 leading-relaxed mb-10 max-w-md">
            We care about the impact that we create on the environment and
            employ the most sustainable practices while making our projects.
          </p>

          <img
            src="/images/tree-watering.jpg"
            alt="Sustainable plantation activity"
            className="sustainability-image-right w-full rounded-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
