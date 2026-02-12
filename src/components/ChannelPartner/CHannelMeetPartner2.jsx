import React, { useState } from "react";
import { FiChevronLeft, FiChevronRight, FiCalendar, FiMapPin } from "react-icons/fi";

const MEETS = [
    {
        title: "PURVA SILVERSKY",
        description:
            "Our Channel Partner Meet was a vibrant fusion of entertainment, excitement, and celebration—an evening that beautifully echoed the energy and camaraderie of our ever-growing Puravankara Channel Partner family. The event was filled with inspiring moments as we revisited Puravankara Limited’s remarkable performance, offered an exclusive preview of our upcoming launches, and honoured the exceptional achievements of our top-performing Channel Partners. A night to remember, it truly captured the spirit of progress, partnership, and shared success.",
        date: "November 2025",
        location: "ITC Carlton, Bangalore",
        image:
            "https://images.unsplash.com/photo-1529429617124-a4df16d3a8f0?auto=format&fit=crop&w=1600&q=80",
    },
    {
        title: "PURVA HIGHLANDS",
        description:
            "An exclusive evening celebrating collaboration and milestones. The meet reinforced trust, unveiled strategic roadmaps, and recognised partner excellence in a setting designed for impact and engagement.",
        date: "August 2025",
        location: "JW Marriott, Mumbai",
        image:
            "https://images.unsplash.com/photo-1519222970733-f546218fa6d7?auto=format&fit=crop&w=1600&q=80",
    },
];

const ChannelPartnerMeet2 = () => {
    const [index, setIndex] = useState(0);
    const total = MEETS.length;
    const current = MEETS[index];

    const next = () => setIndex((prev) => (prev + 1) % total);
    const prev = () => setIndex((prev) => (prev - 1 + total) % total);

    return (
        <section className="max-w-7xl mx-auto px-15 py-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

                {/* Content */}
                <div>
                    <h3 className="text-xl font-semibold tracking-wide">
                        {current.title}
                    </h3>
                    <span className="block w-10 h-0.5 bg-red-500 mt-2 mb-6" />

                    <p className="text-gray-700 leading-relaxed">
                        {current.description}
                    </p>

                    <div className="mt-8 space-y-4">
                        <div className="flex items-center gap-3 text-sm text-gray-700">
                            <FiCalendar className="text-red-500" />
                            <span className="uppercase tracking-wide">{current.date}</span>
                        </div>

                        <div className="flex items-center gap-3 text-sm text-gray-700">
                            <FiMapPin className="text-red-500" />
                            <span className="uppercase tracking-wide">
                                {current.location}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Image Carousel */}
                <div className="relative">
                    <img
                        src={current.image}
                        alt={current.title}
                        className="w-full h-[420px] object-cover shadow-lg"
                        draggable={false}
                    />

                    <button
                        onClick={prev}
                        aria-label="Previous"
                        className="absolute left-4 top-1/2 -translate-y-1/2 
                       w-10 h-10 rounded-full bg-red-500 text-white 
                       flex items-center justify-center shadow-md hover:bg-red-600 transition"
                    >
                        <FiChevronLeft />
                    </button>

                    <button
                        onClick={next}
                        aria-label="Next"
                        className="absolute right-4 top-1/2 -translate-y-1/2 
                       w-10 h-10 rounded-full bg-red-500 text-white 
                       flex items-center justify-center shadow-md hover:bg-red-600 transition"
                    >
                        <FiChevronRight />
                    </button>
                </div>

            </div>


        </section>
    );
};

export default ChannelPartnerMeet2;
