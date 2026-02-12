import React, { useLayoutEffect, useRef } from "react";
import { HiOutlineHome, HiOutlineDownload } from "react-icons/hi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const configurations = [
  {
    type: "2 BHK",
    carpet: "1,050 – 1,200 SQ.FT",
    price: "₹85 LAKHS – ₹1.2 CR",
    units: "45 Units Available",
  },
  {
    type: "3 BHK",
    carpet: "1,450 – 1,650 SQ.FT",
    price: "₹1.3 CR – ₹1.8 CR",
    units: "62 Units Available",
  },
  {
    type: "4 BHK",
    carpet: "2,100 – 2,400 SQ.FT",
    price: "₹2.0 CR – ₹2.5 CR",
    units: "28 Units Available",
  },
  {
    type: "Penthouse",
    carpet: "3,200 – 3,800 SQ.FT",
    price: "₹4.5 CR ONWARDS",
    units: "8 Units Available",
  },
];

const ConfigurationSection = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".config-card");

      // Initial state
      gsap.set(cards, { opacity: 0, y: 24 });

      // Scroll reveal
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });

      // Card hover interactions
      cards.forEach((card) => {
        const cta = card.querySelector(".config-cta");
        const icon = card.querySelector(".cta-icon");
        const badge = card.querySelector(".config-badge");

        // Badge emphasis
        gsap.fromTo(
          badge,
          { scale: 0.95, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: "power2.out",
            delay: 0.2,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );

        card.addEventListener("mouseenter", () => {
          gsap.to(card, {
            y: -6,
            boxShadow: "0 12px 24px rgba(0,0,0,0.08)",
            duration: 0.3,
            ease: "power2.out",
          });

          gsap.to(cta, {
            backgroundColor: "#f3f4f6",
            duration: 0.25,
          });

          gsap.to(icon, {
            x: 4,
            duration: 0.25,
            ease: "power2.out",
          });
        });

        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            y: 0,
            boxShadow: "0 0 0 rgba(0,0,0,0)",
            duration: 0.3,
            ease: "power2.out",
          });

          gsap.to(cta, {
            backgroundColor: "#ffffff",
            duration: 0.25,
          });

          gsap.to(icon, {
            x: 0,
            duration: 0.25,
            ease: "power2.out",
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 px-4 bg-[#f7f7f5]">
      <div className="max-w-7xl mx-auto px-6 md:px-14">
        {/* Header */}
        <h2 className="text-2xl tracking-widest text-black uppercase font-medium">
          Configuration
        </h2>
        <p className="mt-2 text-[16px] text-gray-500">
          Choose from a variety of thoughtfully designed floor plans
        </p>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {configurations.map((item, index) => (
            <div
              key={index}
              className="config-card bg-white rounded-md p-4 flex flex-col justify-between will-change-transform"
            >
              {/* Top */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-[20px] font-medium text-black">
                    {item.type}
                  </h3>
                  <HiOutlineHome size={28} className="text-red-500" />
                </div>

                {/* Carpet Area */}
                <div className="mb-1">
                  <p className="text-[13px] text-gray-500 mb-1">
                    ⬚&nbsp; Carpet Area
                  </p>
                  <p className="text-[14px] text-black ml-3">
                    {item.carpet}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <p className="text-[13px] text-gray-500 mb-1">
                    ₹&nbsp; Price Range
                  </p>
                  <p className="text-[14px] text-black ml-3">
                    {item.price}
                  </p>
                </div>

                {/* Units */}
                <div className="config-badge bg-green-50 text-green-700 w-full text-[13px] px-4 py-1 rounded-md inline-block mb-4">
                  {item.units}
                </div>
              </div>

              {/* CTA */}
              <button className="config-cta mt-4 flex items-center justify-center gap-2 border border-gray-400 rounded-md py-1 text-[13px] transition">
                <HiOutlineDownload className="cta-icon text-lg" />
                Download Brochure
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConfigurationSection;
