import React from "react";

const projects = [
    {
        id: 1,
        name: "Purva Silversky",
        addressLine1: "Huskur Rd, Phase 2, Electronic City,",
        addressLine2: "Bengaluru, Karnataka 95959",
        image:
            "https://images.unsplash.com/photo-1501183638710-841dd1904471",
        details: [
            { label: "Available unit", value: "365" },
            { label: "Price", value: "₹ 2.30 Cr Onward" },
            { label: "Residential Apartment", value: "3, 4 BHK Homes" },
            { label: "Unit size", value: "1864 Sq. Ft Onward" },
        ],
    },
    {
        id: 1,
        name: "Purva Silversky",
        addressLine1: "Huskur Rd, Phase 2, Electronic City,",
        addressLine2: "Bengaluru, Karnataka 95959",
        image:
            "https://images.unsplash.com/photo-1501183638710-841dd1904471",
        details: [
            { label: "Available unit", value: "365" },
            { label: "Price", value: "₹ 2.30 Cr Onward" },
            { label: "Residential Apartment", value: "3, 4 BHK Homes" },
            { label: "Unit size", value: "1864 Sq. Ft Onward" },
        ],
    },
    {
        id: 1,
        name: "Purva Silversky",
        addressLine1: "Huskur Rd, Phase 2, Electronic City,",
        addressLine2: "Bengaluru, Karnataka 95959",
        image:
            "https://images.unsplash.com/photo-1501183638710-841dd1904471",
        details: [
            { label: "Available unit", value: "365" },
            { label: "Price", value: "₹ 2.30 Cr Onward" },
            { label: "Residential Apartment", value: "3, 4 BHK Homes" },
            { label: "Unit size", value: "1864 Sq. Ft Onward" },
        ],
    },
    {
        id: 1,
        name: "Purva Silversky",
        addressLine1: "Huskur Rd, Phase 2, Electronic City,",
        addressLine2: "Bengaluru, Karnataka 95959",
        image:
            "https://images.unsplash.com/photo-1501183638710-841dd1904471",
        details: [
            { label: "Available unit", value: "365" },
            { label: "Price", value: "₹ 2.30 Cr Onward" },
            { label: "Residential Apartment", value: "3, 4 BHK Homes" },
            { label: "Unit size", value: "1864 Sq. Ft Onward" },
        ],
    },
];

const ProjectGrid = () => {
    return (
        <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-15">
                {projects.map((project) => (
                    <div key={project.id} className="bg-white ">
                        {/* Image */}
                        <img
                            src={project.image}
                            alt={project.name}
                            className="w-70 h-[130px] object-cover"
                        />

                        {/* Content */}
                        <div className="px-3 py-4">
                            {/* Title */}
                            <h3 className="text-[18px] font-medium text-black">
                                {project.name}
                            </h3>

                            {/* Address */}
                            <p className="mt-1 text-[12px] text-gray-500 leading-[1.4]">
                                {project.addressLine1}
                                <br />
                                {project.addressLine2}
                            </p>

                            {/* Details */}
                            <div className="mt-4 grid grid-cols-2 gap-y-3 text-[10px]">
                                {project.details.map((item, index) => (
                                    <div key={index}>
                                        <p className="text-red-800 mb-0.5">
                                            {item.label}
                                        </p>
                                        <p className="text-black font-semibold">
                                            {item.value}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* Actions */}
                            <div className="mt-3 flex gap-2">
                                <button className="bg-black text-white text-[10px] px-3 py-2">
                                    Enquire now
                                </button>
                                <button className="border border-black text-[10px] px-5 py-2 text-black font-semibold">
                                    Book a site visit
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProjectGrid;
