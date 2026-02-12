import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EvosValues = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) return;

    const q = gsap.utils.selector(sectionRef);

    const ctx = gsap.context(() => {
      // Card stagger
      gsap.from(q(".evos-values__card"), {
        y: 48,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // Icon pop
      gsap.from(q(".evos-values__icon"), {
        scale: 0.85,
        opacity: 0,
        duration: 0.5,
        ease: "back.out(2)",
        stagger: 0.15,
        delay: 0.2,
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
      className="evos-values bg-white py-20"
    >
      <div className="max-w-7xl mx-auto px-14">
        <div className="evos-values__grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* CARD 1 */}
          <div className="evos-values__card rounded-xl p-6 bg-gradient-to-b from-red-50 to-white shadow-sm">
            <div className="evos-values__icon w-12 h-12 flex items-center justify-center rounded-lg bg-red-500 text-white text-xl mb-5">
              ❤
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Love & Compassion
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed">
              Every member is valued and respected in our community. We foster an
              environment where compassion drives everything we do.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="evos-values__card rounded-xl p-6 bg-gradient-to-b from-blue-50 to-white shadow-sm">
            <div className="evos-values__icon w-12 h-12 flex items-center justify-center rounded-lg bg-blue-500 text-white text-xl mb-5">
              📈
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Growth & Innovation
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed">
              Endless opportunities for personal and professional development.
              We encourage innovation and creative thinking.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="evos-values__card rounded-xl p-6 bg-gradient-to-b from-green-50 to-white shadow-sm">
            <div className="evos-values__icon w-12 h-12 flex items-center justify-center rounded-lg bg-green-500 text-white text-xl mb-5">
              👥
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Collaborative Culture
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed">
              Work together to build a better world for everyone. Teamwork and
              collaboration are at our core.
            </p>
          </div>

          {/* CARD 4 */}
          <div className="evos-values__card rounded-xl p-6 bg-gradient-to-b from-purple-50 to-white shadow-sm">
            <div className="evos-values__icon w-12 h-12 flex items-center justify-center rounded-lg bg-purple-500 text-white text-xl mb-5">
              🏅
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Excellence
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed">
              Delivering quality Lovemarks to 5000 happy families. Excellence is
              not just a goal, it's our standard.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default EvosValues;
