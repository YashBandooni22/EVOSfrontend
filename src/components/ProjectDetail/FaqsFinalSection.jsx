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
    <div ref={refProp} className="border border-gray-300 bg-white">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between px-6 py-4 text-left"
      >
        <span className="text-lg font-medium text-black">
          {item.question}
        </span>

        <FiPlus
          className={`text-xl text-black transition-transform duration-300 ${
            isOpen ? "rotate-45" : ""
          }`}
        />
      </button>

      {isOpen && item.answer && (
        <div className="px-6 pb-5 text-sm leading-relaxed text-gray-700 whitespace-pre-line">
          {item.answer}
        </div>
      )}
    </div>
  );
};

const FaqsFinalSection = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const faqRefs = useRef([]);
  const ctaRef = useRef(null);
  const bottomCtaRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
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

      gsap.from(bottomCtaRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: bottomCtaRef.current,
          start: "top 90%",
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto max-w-7xl px-16">
        {/* Badge */}
        <div className="mb-6 flex justify-center">
          <div className="flex items-center gap-2 rounded-lg bg-black px-3 py-1.5 text-sm font-medium text-white">
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-white text-xs">
              ?
            </span>
            FAQS
          </div>
        </div>

        {/* Heading */}
        <h2 className="mb-12 text-center text-2xl font-medium tracking-widest text-red-500">
          FREQUENTLY ASKED QUESTIONS
        </h2>

        {/* Main Grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* FAQ List */}
          <div className="col-span-8 space-y-4">
            {faqs.map((item, index) => (
              <FaqItem
                key={index}
                item={item}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                refProp={(el) => (faqRefs.current[index] = el)}
              />
            ))}
          </div>

          {/* Right CTA */}
          <div
            ref={ctaRef}
            className="col-span-4 border border-gray-300 px-10 py-10 flex flex-col justify-between"
          >
            <div>
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center">
                <img src="/Vector355.png" alt="CTA Icon" />
              </div>

              <h3 className="mb-4 text-xl font-semibold text-black">
                Do you have more questions?
              </h3>

              <p className="text-sm leading-relaxed text-gray-700">
                End-to-end payments and financial management in a single solution.
                <br />
                Meet the right platform to help
                <br />
                realize.
              </p>
            </div>

            <button className="mt-10 w-full bg-red-500 py-3 text-sm font-medium text-white">
              Book a site visit
            </button>
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          ref={bottomCtaRef}
          className="mt-16 rounded-xl bg-red-50 px-10 py-8"
        >
          <h4 className="mb-2 text-lg font-medium text-black">
            Still have questions?
          </h4>

          <p className="mb-6 text-sm text-gray-700">
            Our team is here to help you with any queries about the project.
          </p>

          <div className="flex flex-wrap gap-6 text-sm text-red-500">
            <span>📞 +91 98765 43210</span>
            <span>✉️ info@skylineresidency.com</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqsFinalSection;
