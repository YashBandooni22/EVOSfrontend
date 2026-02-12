import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiUsers, FiHeart, FiMail } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    title: "Partner With Us",
    desc: "Collaborate on meaningful CSR initiatives",
    button: "Learn More",
    icon: <FiUsers size={28} />,
    color: "bg-red-500",
  },
  {
    title: "Volunteer",
    desc: "Join our community of changemakers",
    button: "Learn More",
    icon: <FiHeart size={28} />,
    color: "bg-orange-500",
  },
  {
    title: "Contact CSR Team",
    desc: "Have questions? We're here to help",
    button: "Learn More",
    icon: <FiMail size={28} />,
    color: "bg-red-500",
  },
];

const GetInvolvedSection = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.from(headingRef.current.children, {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      // Cards stagger
      gsap.from(cardsRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-10 px-15 bg-[#f6f6f4] text-center"
    >
      {/* Heading */}
      <div ref={headingRef}>
        <h2 className="text-3xl tracking-wide">GET INVOLVED</h2>
        <p className="mt-3 text-gray-600">
          Be a part of the change you wish to see in the world
        </p>
        <div className="mt-6 w-16 h-[3px] bg-yellow-400 mx-auto" />
      </div>

      {/* Cards */}
      <div className="mt-1 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {cards.map((card, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            className={`bg-white rounded-lg shadow-lg p-8 transition-transform duration-300 hover:-translate-y-2 
            }`}
          >
            <div
              className={`w-14 h-14 mx-auto flex items-center justify-center rounded-md text-white ${card.color}`}
            >
              {card.icon}
            </div>

            <h3 className="mt-6 text-lg font-semibold">{card.title}</h3>
            <p className="mt-3 text-sm text-gray-600">{card.desc}</p>

            <button
              className={`mt-6 w-full py-1.5 text-white text-xs  rounded-md transition ${
                card.color
              } hover:opacity-90`}
            >
              {card.button}
            </button>
          </div>
        ))}
      </div>

      {/* Footer text */}
      <div className="mt-16">
        <p className="text-gray-600">
          Every contribution matters. Every action counts.
        </p>
        <p className="mt-2 text-orange-500 font-medium">
          Together, we create impact.
        </p>
      </div>
    </section>
  );
};

export default GetInvolvedSection;
