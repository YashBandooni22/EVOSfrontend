import React from "react";
import {
  AiOutlineHeart,
  AiOutlineLineChart,
  AiOutlineTeam,
  AiOutlineTrophy,
} from "react-icons/ai";

const stats = [
  {
    icon: <AiOutlineHeart />,
    value: "5000+",
    title: "Happy Families",
    desc: "Delivered their Lovemarks",
    color: "red",
  },
  {
    icon: <AiOutlineLineChart />,
    value: "15+",
    title: "Growth Focus",
    desc: "Career development opportunities",
    color: "blue",
  },
  {
    icon: <AiOutlineTeam />,
    value: "15+",
    title: "Team Members",
    desc: "Talented professionals",
    color: "green",
  },
  {
    icon: <AiOutlineTrophy />,
    value: "15+",
    title: "Years Excellence",
    desc: "Building with love",
    color: "purple",
  },
];

const TeamEvosSection = () => {
  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-14">

        {/* Hero Banner */}
        <div
          className="relative w-full h-[260px] flex items-center justify-center text-center rounded-sm overflow-hidden"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-red-800/90" />

          <div className="relative z-10">
            <h2 className="text-white text-3xl tracking-widest font-medium uppercase">
              Team Evos
            </h2>
            <p className="text-white text-sm tracking-wider uppercase mt-3">
              Where opportunities meet excellence
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-sm shadow-sm p-6 text-center"
            >
              <div
                className={`mx-auto w-12 h-12 flex items-center justify-center rounded-md bg-${item.color}-100 text-${item.color}-600 text-xl`}
              >
                {item.icon}
              </div>

              <h3 className="mt-4 text-2xl font-semibold text-gray-900">
                {item.value}
              </h3>

              <h4 className="mt-2 text-sm font-semibold uppercase text-gray-800">
                {item.title}
              </h4>

              <p className="mt-2 text-xs text-gray-500 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TeamEvosSection;
