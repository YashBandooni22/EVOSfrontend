import React, { useState } from "react";
import ProjectDetailModal from "./ProjectDetailModal";

const ProjectMapView = () => {
  const [showModal, setShowModal] = useState(true);

  return (
    <section className="relative w-full h-screen">
      {/* Map Background */}
      <div className="absolute inset-0">
        <img
          src="/images/map-bg.png"
          alt="Map view"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Project Modal */}
      {showModal && (
        <ProjectDetailModal onClose={() => setShowModal(false)} />
      )}

      {/* Bottom Left Legend */}
      <div className="absolute bottom-6 left-6 bg-white rounded-xl shadow-lg p-4 w-[200px] z-10">
        <h4 className="text-xs font-semibold mb-3">
          Project Status
        </h4>

        <ul className="space-y-2 text-xs">
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-green-600" />
            Completed
          </li>

          <li className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-black" />
            Ongoing
          </li>

          <li className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-yellow-600" />
            Upcoming
          </li>
        </ul>
      </div>
    </section>
  );
};

export default ProjectMapView;
