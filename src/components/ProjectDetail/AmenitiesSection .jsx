import React, { useLayoutEffect, useRef } from "react";
import {
  FiActivity,
  FiDroplet,
  FiMap,
  FiTruck,
  FiShield,
  FiGrid,
  FiUsers,
  FiTrendingUp,
  FiPlay,
  FiCoffee,
  FiFeather,
  FiStar,
} from "react-icons/fi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const amenities = [
  { icon: FiActivity, title: "Modern Gymnasium", description: "Fully-equipped fitness center" },
  { icon: FiDroplet, title: "Swimming Pool", description: "Olympic-size infinity pool" },
  { icon: FiMap, title: "Landscaped Garden", description: "Beautifully designed green spaces" },
  { icon: FiTruck, title: "Ample Parking", description: "Multi-level parking facility" },
  { icon: FiShield, title: "24/7 Security", description: "CCTV surveillance & guards" },
  { icon: FiGrid, title: "Indoor Games", description: "Table tennis, carrom & more" },
  { icon: FiUsers, title: "Clubhouse", description: "Premium community clubhouse" },
  { icon: FiTrendingUp, title: "Jogging Track", description: "Dedicated running track" },
  { icon: FiPlay, title: "Kids Play Area", description: "Safe outdoor playground" },
  { icon: FiCoffee, title: "Cafeteria", description: "In-house café & lounge" },
  { icon: FiFeather, title: "Yoga Deck", description: "Peaceful meditation area" },
  { icon: FiStar, title: "Party Hall", description: "Banquet & celebration space" },
];

const AmenitiesSection = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    // Respect reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".amenity-card");

      /*
        Determine items per row based on Tailwind grid:
        - mobile: 2 cols
        - lg: 4 cols
      */
      const getItemsPerRow = () =>
        window.innerWidth >= 1024 ? 4 : 2;

      const rows = [];
      const itemsPerRow = getItemsPerRow();

      for (let i = 0; i < cards.length; i += itemsPerRow) {
        rows.push(cards.slice(i, i + itemsPerRow));
      }

      // Set initial state once (GPU-friendly)
      gsap.set(cards, {
        opacity: 0,
        y: 24,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      /*
        Animate row-by-row:
        - Each row fades and lifts together
        - Slight horizontal stagger for premium feel
      */
      rows.forEach((row) => {
        tl.to(
          row,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.08,
          },
          "+=0.12"
        );
      });
    }, sectionRef);

    return () => ctx.revert(); // Proper cleanup
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#F0F0F0] py-16 px-13">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-2xl tracking-widest text-gray-500 uppercase mb-2">
            Amenities
          </h2>
          <p className="text-gray-600 max-w-xl">
            Experience world-class amenities designed to elevate your lifestyle
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {amenities.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="amenity-card bg-white p-6 border border-gray-200 hover:shadow-sm transition"
              >
                <Icon className="text-red-500 text-2xl mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
