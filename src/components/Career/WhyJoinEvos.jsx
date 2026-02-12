import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WhyJoinEvos = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) return;

    const q = gsap.utils.selector(sectionRef);

    const ctx = gsap.context(() => {
      // Header reveal
      gsap.from(q(".why-evos__header"), {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // Paragraph stagger
      gsap.from(q(".why-evos__paragraph"), {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: q(".why-evos__content"),
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="why-evos bg-white py-16"
    >
      <div className="max-w-5xl mx-auto px-14">

        {/* HEADER */}
        <div className="why-evos__header text-center mb-10">
          <div className="text-3xl mb-3">🎁</div>

          <h2 className="text-2xl font-semibold text-gray-900">
            Why Join EVOS?
          </h2>

          <span className="block mt-1 text-sm text-gray-500 uppercase tracking-wide">
            EVOS Buildcon
          </span>
        </div>

        {/* CONTENT */}
        <div className="why-evos__content space-y-5 text-gray-700 text-sm leading-relaxed">
          <p className="why-evos__paragraph">
            Are you ready to embark on a rewarding career journey filled with
            growth, innovation, and endless possibilities? At EVOS, we believe in
            nurturing talent, fostering creativity, and empowering individuals to
            reach their fullest potential.
          </p>

          <p className="why-evos__paragraph">
            We don't just construct buildings; we craft spaces that become
            cherished homes for happy families, spreading love and happiness
            throughout society.
          </p>

          <p className="why-evos__paragraph">
            Joining EVOS means becoming part of a community where love and
            compassion are central, where every member is valued, respected, and
            empowered to contribute to our collective mission of building a
            better world.
          </p>

          <p className="why-evos__paragraph">
            Experience the joy of spreading love and creating a lovely life at
            EVOS. Be a part of the journey to deliver excellence.
          </p>
        </div>

      </div>
    </section>
  );
};

export default WhyJoinEvos;
