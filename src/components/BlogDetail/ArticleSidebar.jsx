import React from "react";
import { FiSearch } from "react-icons/fi";

const ArticleSidebar = () => {
  return (
    <aside className="w-full max-w-xs bg-[#f5f5f5] p-4">
      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input
            type="text"
            placeholder="Search Post"
            className="w-full border border-gray-300 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-gray-400"
          />
        </div>
      </div>

      {/* Promo Card */}
      <div className="mb-8 border border-gray-300 bg-white p-6 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-800 text-white">
          {/* simple user icon */}
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12Zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8V22h19.2v-2.8c0-3.2-6.4-4.8-9.6-4.8Z" />
          </svg>
        </div>

        <p className="mb-4 text-sm text-gray-800">
          303,034,758 users chose us. Find out why today.
        </p>

        <button className="bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700">
          View More
        </button>
      </div>

      {/* Topics */}
      <div>
        <h3 className="mb-4 text-lg font-medium text-black">TOPICS</h3>

        <ul className="space-y-3 text-sm">
          <li className="flex items-start gap-2 text-red-600">
            <span className="mt-1 h-2 w-2 rounded-full bg-red-600"></span>
            From Our CEO: 8 Years of the Community That Built Binance
          </li>

          <li className="flex items-start gap-2 text-gray-800">
            <span className="mt-1 h-2 w-2 rounded-full bg-gray-800"></span>
            Main Takeaways
          </li>

          <li className="flex items-start gap-2 text-gray-800">
            <span className="mt-1 h-2 w-2 rounded-full bg-gray-800"></span>
            Binance Users Spearhead Responsible Crypto Adoption
          </li>

          <li className="flex items-start gap-2 text-gray-800">
            <span className="mt-1 h-2 w-2 rounded-full bg-gray-800"></span>
            Value for All
          </li>

          <li className="flex items-start gap-2 text-gray-800">
            <span className="mt-1 h-2 w-2 rounded-full bg-gray-800"></span>
            Binance Users Spearhead Responsible Crypto Adoption
          </li>

          <li className="flex items-start gap-2 text-gray-800">
            <span className="mt-1 h-2 w-2 rounded-full bg-gray-800"></span>
            Value for All
          </li>

          <li className="flex items-start gap-2 text-gray-800">
            <span className="mt-1 h-2 w-2 rounded-full bg-gray-800"></span>
            Innovation That Serves You
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default ArticleSidebar;
