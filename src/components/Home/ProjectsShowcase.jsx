import React from "react";

const projects = [
  {
    id: 1,
    status: "ONGOING",
    title: "Purva Silversky",
    subtitle:
      "Fastest Growing Realty Brand in India ET Now Realty Conclave",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
    details: {
      units: "356",
      price: "₹ 2.30 Cr Onward*",
      type: "Residential Apartments",
      bhk: "3–4 BHK Homes",
      size: "1864 Sq. Ft Onwards*",
    },
  },
  {
    id: 2,
    status: "DELIVERED",
    title: "Purva Silversky",
    subtitle:
      "Fastest Growing Realty Brand in India ET Now Realty Conclave",
    img: "https://images.unsplash.com/photo-1501183638710-841dd1904471",
    details: {
      units: "356",
      price: "₹ 2.30 Cr Onward*",
      type: "Residential Apartments",
      bhk: "3–4 BHK Homes",
      size: "1864 Sq. Ft Onwards*",
    },
  },
  {
    id: 3,
    status: "ONGOING",
    title: "Purva Silversky",
    subtitle:
      "Fastest Growing Realty Brand in India ET Now Realty Conclave",
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e",
    details: {
      units: "356",
      price: "₹ 2.30 Cr Onward*",
      type: "Residential Apartments",
      bhk: "3–4 BHK Homes",
      size: "1864 Sq. Ft Onwards*",
    },
  },
  {
    id: 4,
    status: "UPCOMING",
    title: "Purva Silversky",
    subtitle:
      "Fastest Growing Realty Brand in India ET Now Realty Conclave",
    img: "https://images.unsplash.com/photo-1494526585095-c41746248156",
    details: {
      units: "356",
      price: "₹ 2.30 Cr Onward*",
      type: "Residential Apartments",
      bhk: "3–4 BHK Homes",
      size: "1864 Sq. Ft Onwards*",
    },
  },
  {
    id: 5,
    status: "ONGOING",
    title: "Purva Silversky",
    subtitle:
      "Fastest Growing Realty Brand in India ET Now Realty Conclave",
    img: "https://images.unsplash.com/photo-1484101403633-562f891dc89a",
    details: {
      units: "356",
      price: "₹ 2.30 Cr Onward*",
      type: "Residential Apartments",
      bhk: "3–4 BHK Homes",
      size: "1864 Sq. Ft Onwards*",
    },
  },
];



const ProjectsShowcase = () => {
  return (
    <section className="bg-[#F0F0F0] px-16 py-14 ">
      {/* Tabs */}
      <div className="flex gap-10 text-sm font-medium mb-10">
        {["ALL", "ONGOING", "DELIVERED", "UPCOMING"].map((tab, index) => (
          <button
            key={tab}
            className={`pb-2 ${
              index === 0
                ? "text-red-500 border-b-2 border-red-500"
                : "text-gray-400"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Horizontal Slider */}
      <div
        className="
          flex gap-6
          overflow-x-auto
          scroll-smooth
          snap-x snap-mandatory
          scrollbar-hide
        "
      >
        {projects.map((project) => (
          <div
            key={project.id}
            className="
              group relative
              min-w-[220px] h-[340px]
              snap-start
              overflow-hidden
              cursor-pointer
            "
          >
            {/* Image */}
            <img
              src={`${project.img}?auto=format&fit=crop&w=800&q=80`}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/30 transition-colors duration-500 group-hover:bg-black/60" />

            {/* Default content */}
            <div className="absolute bottom-6 left-3 right-3 text-white transition-opacity duration-300 group-hover:opacity-0">
              <h3 className="text-xl font-semibold">
                {project.title}
              </h3>
              <p className="text-xs text-gray-200">
                {project.subtitle}
              </p>
            </div>

            {/* Hover details */}
            <div className="absolute inset-0 py-6 px-3 flex flex-col justify-between text-gray-300 opacity-0 translate-y-6 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 backdrop-blur-md bg-black/0">
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-200 mb-4">
                  {project.subtitle}
                </p>

                <div className="text-xs space-y-2">
                  <p>Available unit: {project.details.units}</p>
                  <p>Price: {project.details.price}</p>
                  <p>{project.details.type}</p>
                  <p>{project.details.bhk}</p>
                  <p>Unit Size: {project.details.size}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="px-3 py-2 border border-white text-[10px] rounded-md hover:bg-white hover:text-black transition">
                  Book a site visit
                </button>
                <button className="px-3 py-2 bg-white text-black text-[10px] rounded-md hover:bg-gray-200 transition">
                  Enquire now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};


export default ProjectsShowcase;
