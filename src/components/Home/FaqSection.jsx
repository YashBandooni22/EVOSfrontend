import React, { useState, useLayoutEffect, useRef } from "react";
import { FiPlus } from "react-icons/fi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: "The expense windows adapted sir. Wrong widen drawn.",
    answer:
      "OFFENDING BELONGING PROMOTION PROVISION AN BE OH CONSULTED OURSELVES.\n\nIT. BLESSING WELCOMED LADYSHIP SHE MET HUMOURED SIR BREEDING HER.",
  },
  {
    question: "Six curiosity day assurance bed necessary?",
  },
  {
    question: "Produce say the ten moments parties?",
  },
  {
    question: "Simple innate summer fat appear basket his desire joy?",
  },
  {
    question: "Outward clothes promise at gravity do excited?",
  },
];

const FaqItem = ({ item, isOpen, onToggle, refProp }) => {
  return (
    <div ref={refProp} className="border border-gray-300 max-w-7xl">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between px-6 py-2 text-left"
      >
        <span className="text-xl font-semibold text-black">{item.question}</span>
        <FiPlus className="text-xl text-gray-700" />
      </button>

      {isOpen && item.answer && (
        <div className="px-6 pb-5 text-xs leading-none text-gray-700 whitespace-pre-line">
          {item.answer}
        </div>
      )}
    </div>
  );
};

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const faqRefs = useRef([]);
  const ctaRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Animate FAQ items from bottom
      gsap.from(faqRefs.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: faqRefs.current[0],
          start: "top 85%",
        },
      });

      // Animate CTA card from bottom
      gsap.from(ctaRef.current, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 85%",
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full bg-white py-4">
      <div className="mx-auto max-w-7xl px-6">
        {/* Top Badge */}
        <div className="mb-6 flex justify-center">
          <div className="flex items-center gap-2 rounded-lg bg-black px-2 py-1.5 text-sm font-medium text-white">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-black text-white border border-white">
              ?
            </span>
            FAQS
          </div>
        </div>

        {/* Title */}
        <h2 className="mb-10 text-center text-2xl font-medium tracking-widest text-red-500">
          FREQUENTLY ASKED QUESTIONS
        </h2>

        {/* Content Grid */}
        <div className="grid grid-cols-12 gap-5">
          {/* Left FAQs */}
          <div className="col-span-8 space-y-5">
            {faqs.map((item, index) => (
              <FaqItem
                key={index}
                item={item}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                refProp={(el) => (faqRefs.current[index] = el)}
              />
            ))}
          </div>

          {/* Right CTA Card */}
          <div
            ref={ctaRef}
            className="col-span-4 border border-gray-300 pt-10 py-4 px-9 text-center flex flex-col justify-between h-full"
          >
            <div>
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center">
                <img src="/Vector355.png" alt="" />
              </div>

              <h3 className="mb-4 text-xl font-semibold text-gray-900">
                Do you have more questions?
              </h3>

              <p className="mb-8 text-md leading-relaxed text-gray-900">
                End-to-end payments and financial management in a single solution.
                <br />
                Meet the right platform to help
                <br />
                realize.
              </p>
            </div>

            <button className="w-full bg-gradient-to-r from-red-600 to-red-500 py-3 text-md font-sm text-white">
              Book a site visit
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
