import React, { useState } from "react";
import { FaPlay, FaPause } from "react-icons/fa";

const HeroWithCTA = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="w-full">
      {/* Top White Header */}
      <div className="bg-[#F0F0F0] px-6 md:px-20 py-8">
        <p className="text-red-500 uppercase tracking-widest text-xl ">
          Short Message from Managing Director
        </p>

        <p className="text-gray-800 text-base md:text-md max-w-3xl">
          A glimpse into the recognitions that have quietly shaped our journey.
        </p>
      </div>

      {/* Image Section */}
      <div className="relative h-[80vh] w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1920&q=80"
          alt="Background"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Optional subtle overlay (very light, like Figma) */}
        <div className="absolute inset-0 bg-black/10" />

        {/* Center Play Button */}
        <div className="relative z-10 flex h-full items-center justify-center">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white shadow-xl hover:bg-red-700 transition"
          >
            {isPlaying ? (
              <FaPause size={16} />
            ) : (
              <FaPlay size={16} className="ml-1" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroWithCTA;
