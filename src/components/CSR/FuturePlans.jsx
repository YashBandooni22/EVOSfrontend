import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FuturePlans = () => {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const cardsRef = useRef([]);
  const ctaRef = useRef(null);
  const scrollHintRef = useRef(null);
  const initialized = useRef(false);

  cardsRef.current = [];

  useLayoutEffect(() => {
    if (initialized.current) return; // 🚫 prevent double run
    initialized.current = true;

    const ctx = gsap.context(() => {

      // Background zoom
      gsap.from(bgRef.current, {
        scale: 1.1,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true, // 🚫 prevents replay
        },
      });

      tl.from(".future-heading", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      })
        .from(
          ".future-line",
          {
            scaleX: 0,
            transformOrigin: "center",
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.4"
        )
        .from(
          ".future-quote",
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.3"
        )
        .from(
          cardsRef.current,
          {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          ctaRef.current,
          {
            scale: 0.9,
            opacity: 0,
            duration: 0.5,
            ease: "back.out(1.7)",
          },
          "-=0.3"
        );

      // Floating scroll hint (only once)
      gsap.to(scrollHintRef.current, {
        y: 8,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });

    }, sectionRef);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center text-white px-15 py-10 overflow-hidden"
    >
      {/* Background */}
      <div ref={bgRef} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1509395176047-4a66953fd231"
          alt="Future Plans"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center px-6">
        <h1 className="future-heading text-3xl tracking-wide">
          FUTURE PLANS
        </h1>

        <div className="future-line w-10 h-[2px] bg-yellow-400 mx-auto my-6" />

        <p className="future-quote italic text-sm md:text-lg text-gray-200 max-w-3xl mx-auto">
          “Committed to creating lasting value for society and the planet.”
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {[
            {
              img: "/Icon.png",
              title: "Global Impact",
              description:
                "Expanding our reach to touch more lives across communities",
            },
            {
              img: "/Vector.png",
              title: "Sustainable Future",
              description:
                "Leading environmental initiatives for a greener tomorrow",
            },
            {
              img: "/Vector (1).png",
              title: "Community First",
              description:
                "Building stronger, more resilient communities together",
            },
          ].map((item, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) cardsRef.current.push(el);
              }}
              className="backdrop-blur-md bg-white/10 border border-white/20 p-8 text-center"
              onMouseEnter={(e) =>
                gsap.to(e.currentTarget, { y: -10, duration: 0.3 })
              }
              onMouseLeave={(e) =>
                gsap.to(e.currentTarget, { y: 0, duration: 0.3 })
              }
            >
              <div className="flex justify-center mb-6">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-10 h-10 object-contain"
                />
              </div>

              <h3 className="text-lg font-semibold mb-3">
                {item.title}
              </h3>

              <p className="text-sm text-gray-200 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10">
          <button
            ref={ctaRef}
            className="bg-red-600 px-8 py-3 text-sm font-medium"
          >
            Join Our Vision →
          </button>
        </div>

        {/* Scroll Hint */}
        <p
          ref={scrollHintRef}
          className="mt-6 text-xs text-gray-300 opacity-70"
        >
          Scroll to explore
        </p>
      </div>
    </section>
  );
};

export default FuturePlans;
