import React from "react";
import { AiOutlineClose } from "react-icons/ai";
import { MdLocationOn } from "react-icons/md";

const ProjectDetailModal = ({ onClose }) => {
  return (
    <aside className="absolute top-6 right-6 w-[360px] bg-white rounded-2xl shadow-xl overflow-hidden z-20">
      {/* Image */}
      <div className="relative">
        <img
          src="/images/project-cover.jpg"
          alt="EVOS Heritage Plaza"
          className="w-full h-[180px] object-cover border"
        />

        {/* Category Badge */}
        <span className="absolute top-4 left-4 bg-black text-white text-xs px-3 py-1 rounded-full uppercase tracking-wide">
          Commercial
        </span>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-white rounded-full p-2 shadow hover:bg-gray-100"
        >
          <AiOutlineClose size={16} />
        </button>
      </div>

      {/* Content */}
      <div className="p-3">
        <h2 className="text-lg font-semibold mb-2">
          EVOS Heritage Plaza
        </h2>

        {/* Location */}
        <div className="flex items-center text-xs text-gray-600 mb-3">
          <MdLocationOn className="mr-1" />
          Historic District, Old Town
        </div>

        {/* Status */}
        <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full mb-3">
          <span className="w-2 h-2 bg-green-600 rounded-full" />
          Completed
        </span>

        <hr className="mb-3" />

        {/* About */}
        <div className="mb-3">
          <h3 className="text-xs font-semibold mb-2">About</h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            Restored heritage building transformed into premium
            commercial and retail space.
          </p>
        </div>

        {/* Highlights */}
        <div>
          <h3 className="text-xs font-semibold mb-3">
            Key Highlights
          </h3>

          <ul className="space-y-3">
            <li className="flex items-center bg-gray-50 px-4 py-3 rounded-lg text-xs">
              <span className="w-2 h-2 bg-yellow-500 rounded-full mr-3" />
              Heritage Architecture
            </li>

            <li className="flex items-center bg-gray-50 px-4 py-3 rounded-lg text-xs">
              <span className="w-2 h-2 bg-yellow-500 rounded-full mr-3" />
              Modern Amenities
            </li>
          </ul>
        </div>
      </div>
    </aside>
  );
};

export default ProjectDetailModal;
