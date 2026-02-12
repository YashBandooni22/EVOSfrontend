import React from "react";
import Navbar from "../layout/components/Navbar";
import ProjectHeader from "../components/ProjectList/ProjectHeader.jsx";
import ProjectFilter from "../components/ProjectList/ProjectFIlter.jsx";
import ProjectGrid from "../components/ProjectList/ProjectGrid.jsx";

const ProjectList = () => {
  return (
    <>
      <div className="relative h-screen">
        <Navbar />
        <ProjectHeader />
      </div>

      {/* Content Section */}
      <section className="max-w-[1440px] mx-auto bg-[#F0F0F0]">
        <div className="flex  min-hh-screen ">
          <ProjectFilter />
          <ProjectGrid />
        </div>
      </section>
    </>
  );
};

export default ProjectList;
