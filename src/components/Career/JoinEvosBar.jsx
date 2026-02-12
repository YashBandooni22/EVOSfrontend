import React, { useState } from "react";
import JobApplicationModal from "./JobApplicationModal";

const JoinEvosBar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section className="w-full bg-gray-100 border-b mt-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          
          {/* Left Content */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Join EVOS
            </h3>
            <p className="text-xs uppercase tracking-wide text-gray-500 mt-1">
              Building futures with love. Be a part of it today!
            </p>
          </div>

          {/* CTA */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="self-start sm:self-auto bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-5 py-2 rounded-sm transition"
          >
            Apply Now
          </button>
        </div>
      </section>

      {/* Modal */}
      {open && <JobApplicationModal onClose={() => setOpen(false)} />}
    </>
  );
};

export default JoinEvosBar;
