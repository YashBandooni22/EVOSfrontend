import React, { useLayoutEffect, useRef } from "react";
import { FiMapPin } from "react-icons/fi";
import { BsBuildings } from "react-icons/bs";
import gsap from "gsap";

const projects = [
  {
    title: "EVOS Skyline Towers",
    location: "Downtown, Metropolitan City",
    description:
      "A landmark 45-story twin tower development featuring luxury residences with panoramic city",
    status: "Completed",
    statusColor: "text-green-600 bg-green-50",
  },
  {
    title: "EVOS Business Park",
    location: "Tech District, Innovation Hub",
    description:
      "State-of-the-art commercial complex spanning 2 million sq ft, designed for modern enterprises.",
    status: "Ongoing",
    statusColor: "text-blue-600 bg-blue-50",
  },
  {
    title: "EVOS Garden Residences",
    location: "Green Valley, Suburban Heights",
    description:
      "Eco-friendly residential community with 300 units nestled in landscaped gardens.",
    status: "Completed",
    statusColor: "text-green-600 bg-green-50",
  },
  {
    title: "EVOS Marina Bay",
    location: "Waterfront District, Coastal Area",
    description:
      "Exclusive waterfront development with luxury apartments and retail spaces overlooking the",
    status: "Upcoming",
    statusColor: "text-orange-500 bg-orange-50",
  },
  {
    title: "EVOS Tech Campus",
    location: "Innovation Quarter, Silicon Strip",
    description:
      "Modern tech campus with flexible workspaces, collaboration zones, and green",
    status: "Ongoing",
    statusColor: "text-blue-600 bg-blue-50",
  },
  {
    title: "EVOS Heritage Plaza",
    location: "Historic District, Old Town",
    description:
      "Restored heritage building transformed into premium commercial and retail space.",
    status: "Completed",
    statusColor: "text-green-600 bg-green-50",
  },
];

const ProjectCard = React.forwardRef(({ project }, ref) => {
  return (
    <div
      ref={ref}
      className="rounded-xl border border-gray-200 bg-[#F9FAFB] py-6 px-4"
    >
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-900">
          <BsBuildings className="text-white" size={18} />
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${project.statusColor}`}
        >
          {project.status}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-bold text-black">
        {project.title}
      </h3>

      <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
        <FiMapPin size={14} />
        <span>{project.location}</span>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-gray-600">
        {project.description}
      </p>
    </div>
  );
});

const ProjectsSection = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        }
      );

      // Cards animation (same pattern as LegacyHero stats)
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.2,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white py-10 px-10 max-w-7xl mx-auto"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div
          ref={headerRef}
          className="mb-10 flex items-center justify-between"
        >
          <h2 className="text-lg font-medium tracking-widest text-red-500">
            PROJECTS
          </h2>
          <button className="text-sm font-medium text-gray-900 hover:underline">
            VIEW ALL
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              ref={(el) => (cardsRef.current[index] = el)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
