import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const OurSuccessTimeline = () => {
  const panelsRef = useRef([]);
  const textRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const data = [
    {
      year: "2025",
      title: "Fastest Growing Realty Brand in India – ET Now Realty Conclave",
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
    },
    {
      year: "2024",
      title: "Excellence in Residential Development Award",
      img: "https://images.unsplash.com/photo-1501183638710-841dd1904471",
    },
    {
      year: "2023",
      title: "Trusted Real Estate Brand of the Year",
      img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e",
    },
    {
      year: "2022",
      title: "Best Emerging Realty Company",
      img: "https://images.unsplash.com/photo-1494526585095-c41746248156",
    },
    {
      year: "2021",
      title: "Outstanding Contribution to Urban Living",
      img: "https://images.unsplash.com/photo-1529429617124-95b109e86bb8",
    },
  ];

  /* ---------------- INITIAL ---------------- */
  useEffect(() => {
    animatePanels(0);
    animateTextToTop(0, true);
  }, []);

  /* ---------------- ANIMATIONS ---------------- */
  const animatePanels = (active) => {
    panelsRef.current.forEach((panel, index) => {
      if (!panel) return;

      gsap.to(panel, {
        flexGrow: index === active ? 4 : 1,
        duration: 0.6,
        ease: "power3.out",
      });
    });
  };

  const animateTextToTop = (index, immediate = false) => {
    const panel = panelsRef.current[index];
    const text = textRefs.current[index];
    if (!panel || !text) return;

    const panelHeight = panel.offsetHeight;

    gsap.to(text, {
      x: -panel.offsetWidth * 0.08,   // LEFT (relative)
      y: -panelHeight * 0.32,         // UP (relative to height)
      duration: immediate ? 0 : 0.6,
      delay: immediate ? 0 : 0.2,
      ease: "power3.out",
    });
  };

  const animateTextToCenter = (index) => {
    const text = textRefs.current[index];
    if (!text) return;

    gsap.to(text, {
      x: 0,
      y: 0,
      duration: 0.45,
      ease: "power3.out",
    });
  };

  /* ---------------- EVENTS ---------------- */
  const handleHover = (index) => {
    setActiveIndex(index);
    animatePanels(index);

    textRefs.current.forEach((_, i) => {
      if (i === index) {
        animateTextToTop(i);
      } else {
        animateTextToCenter(i);
      }
    });
  };

  const handlePanelLeave = (index) => {
    if (index !== activeIndex) {
      animateTextToCenter(index);
    }
  };

  const handleLeave = () => {
    setActiveIndex(0);
    animatePanels(0);

    textRefs.current.forEach((_, i) => {
      if (i === 0) {
        animateTextToTop(i);
      } else {
        animateTextToCenter(i);
      }
    });
  };

  /* ---------------- RENDER ---------------- */
  return (
    <section className="w-full py-10 bg-[#F0F0F0]">
      {/* HEADER */}
      <div className="mb-5 px-16">
        <p className="text-red-500 text-3xl uppercase mb-2">Our Success</p>
        <p className="text-black text-xl max-w-2xl">
          A glimpse into the recognitions that have quietly shaped our journey.
        </p>
      </div>

      {/* TIMELINE */}
      <div
        className="flex h-[600px] w-full overflow-hidden"
        onMouseLeave={handleLeave}
      >
        {data.map((item, index) => {
          const isActive = activeIndex === index;

          return (
            <div
              key={item.year}
              ref={(el) => (panelsRef.current[index] = el)}
              onMouseEnter={() => handleHover(index)}
              onMouseLeave={() => handlePanelLeave(index)}
              className="relative h-full flex-1 cursor-pointer border-r border-white/10 last:border-r-0"
            >
              <img
                src={`${item.img}?auto=format&fit=crop&w=900&q=80`}
                alt={item.year}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-black/40" />

              {/* TEXT */}
              <div className="absolute inset-0 flex items-center justify-center text-white">
                <div
                  ref={(el) => (textRefs.current[index] = el)}
                  className="pointer-events-none max-w-xs"
                >
                  <p
                    className={`font-light tracking-wide transition-all duration-300 ${
                      isActive ? "text-5xl" : "text-3xl"
                    }`}
                  >
                    {item.year}
                  </p>

                  {isActive && (
                    <p className="text-sm mt-3 leading-relaxed">
                      {item.title}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default OurSuccessTimeline;
